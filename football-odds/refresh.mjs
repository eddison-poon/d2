import { readFile, writeFile, rename } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const apiBase = 'https://api.tipsme.hk/v1/football';
const textName = ref => typeof ref?.nameOriginal==='string' && ref.nameOriginal.trim() && /\p{Script=Han}/u.test(ref.nameOriginal) ? ref.nameOriginal : null;
const num = value => (typeof value==='string' && value.trim() || typeof value==='number') && Number.isFinite(Number(value)) && Number(value)>1 ? Number(value) : null;
const stamp = value => typeof value === 'string' && Number.isFinite(Date.parse(value)) ? Date.parse(value) : null;

export function chooseFixtures(response, now, max=3) {
  if(!Array.isArray(response?.data)||!Number.isInteger(response.meta?.totalPages)||response.meta.totalPages>1) throw Error('Incomplete fixture response or pagination; refusing to mislabel coverage.');
  const seen=new Set();
  return response.data.filter(f => {
    if(f?.isHkjc!==true||f?.status!=='scheduled'||stamp(f.kickoffUtc)===null||stamp(f.kickoffUtc)<=now)return false;
    if(!/^\d+$/.test(String(f.id))||seen.has(String(f.id)))throw Error('Invalid or duplicated fixture ID');
    seen.add(String(f.id));return true;
  }).sort((a,b)=>stamp(a.kickoffUtc)-stamp(b.kickoffUtc)).slice(0,max);
}

export function normalize(f, payload, now) {
  const d=payload?.data;
  if(!d||String(d.matchId)!==String(f.id)||String(d.bookmakerId)!=='1'||!Array.isArray(d.matchResult))throw Error('Unexpected HKJC odds payload');
  if(!d.matchResult.length)return null;
  // Never reuse a previous valid price when the newest quote is incomplete/suspended.
  if(d.matchResult.some(r=>stamp(r?.recordedUtc)===null))throw Error('Undated HKJC quote');
  const latest=[...d.matchResult].sort((a,b)=>stamp(b.recordedUtc)-stamp(a.recordedUtc))[0];
  if(stamp(latest.recordedUtc)>now+60000)throw Error('Future quote timestamp');
  const had=[latest.home,latest.draw,latest.away].map(num);
  if(had.some(x=>x===null))return null;
  const home=textName(f.home),away=textName(f.away),league=textName(f.competition);
  if(!home||!away||!league)throw Error('Missing original Chinese team/competition name');
  return {id:String(f.id),kickoff:f.kickoffUtc,tournament:{name_ch:league},homeTeam:{name_ch:home},awayTeam:{name_ch:away},had,oddsUpdatedAt:latest.recordedUtc};
}

// The source does not guarantee complete all-time history. Count only verifiable
// returned meetings, comparing each historical score in the current fixture's orientation.
export function summarizeH2H(f, payload, now) {
  const data=payload?.data;
  if(!data||String(data.matchId)!==String(f.id)||!Array.isArray(data.meetings))throw Error('Unexpected H2H payload');
  const clean=x=>typeof x==='string'?x.normalize('NFKC').trim():'';
  const currentHome=clean(f.homeTeam?.name_ch),currentAway=clean(f.awayTeam?.name_ch);
  if(!currentHome||!currentAway||currentHome===currentAway)throw Error('Missing or ambiguous current team names');
  const seen=new Set();
  let homeWins=0,draws=0,awayWins=0,skipped=0;
  const hktDate=ms=>new Date(ms+8*3600000).toISOString().slice(0,10);
  const kickoffDate=hktDate(Date.parse(f.kickoff)),today=hktDate(now);
  for(const record of data.meetings){
    const date=record?.date,home=clean(record?.homeTeam),away=clean(record?.awayTeam);
    const same=home===currentHome&&away===currentAway,reverse=home===currentAway&&away===currentHome;
    const score=typeof record?.score==='string'&&record.score.match(/^\s*(\d+)\s*[-–:]\s*(\d+)(?:\s*\(\s*\d+\s*[-–:]\s*\d+\s*\))?\s*$/u);
    const validDate=typeof date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(Date.parse(date)).toISOString().slice(0,10)===date&&date<kickoffDate&&date<=today;
    if(!validDate||(!same&&!reverse)||!score){skipped++;continue;}
    const a=Number(score[1]),b=Number(score[2]);
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)){skipped++;continue;}
    // Historic source IDs can be the placeholder 0. Use a composite key too.
    const key=[date,home,away,clean(record.competition)].join('|');
    const id=/^\d+$/.test(String(record.matchId))&&Number(record.matchId)>0?'id:'+record.matchId:null;
    if(seen.has(key)||(id&&seen.has(id))){skipped++;continue;}
    seen.add(key);if(id)seen.add(id);
    if(a===b)draws++;
    else if((same&&a>b)||(reverse&&b>a))homeWins++;
    else awayWins++;
  }
  const total=homeWins+draws+awayWins;
  return {status:total?(skipped?'partial':'ok'):'unavailable',total,homeWins,draws,awayWins,skipped};
}

export async function collect({request,now=Date.now(),max=3}) {
  if(!Number.isInteger(max)||max<1||max>3)throw Error('PoC limited to 1–3 odds calls per run');
  const fixtures=chooseFixtures(await request('/matches?status=scheduled&locale=zh-HK&tz=480&pageSize=400'),now,max);
  const rows=[];let unavailable=0;
  for(const f of fixtures) {
    const row=normalize(f,await request('/matches/'+encodeURIComponent(f.id)+'/odds/hkjc?markets=matchResult&locale=zh-HK'),now);
    if(row)rows.push(row);else unavailable++;
  }
  const eligible=rows.filter(f=>Math.min(...f.had)<=2);
  let h2hChecked=0,h2hAvailable=0,h2hStopped=false;
  for(const row of eligible){
    if(h2hStopped){row.h2h={status:'unavailable'};continue;}
    try{
      h2hChecked++;
      row.h2h=summarizeH2H(row,await request('/matches/'+encodeURIComponent(row.id)+'/h2h?locale=zh-HK'),now);
      if(row.h2h.total>0)h2hAvailable++;
    }catch{
      // An optional H2H failure must not erase valid odds or trigger further retries.
      row.h2h={status:'unavailable'};h2hStopped=true;
    }
  }
  return {mode:'live-poc',source:'Tipsme / HKJC',generatedAt:new Date(now).toISOString(),coverage:{sampleLimit:max,checked:fixtures.length,available:rows.length,unavailable,h2hChecked,h2hAvailable},fixtures:eligible};
}
function authenticatedRequest(key){
  return async path=>{
    const result=await fetch(apiBase+path,{headers:{Authorization:'Bearer '+key,Accept:'application/json'},signal:AbortSignal.timeout(15000),redirect:'error'});
    if(!result.ok)throw Error('API HTTP '+result.status+' (no retry; inspect provider quota/status)');
    return result.json();
  };
}
async function main(){
  const args=process.argv.slice(2);
  const live=args.includes('--live'),demo=args.includes('--demo');
  const outputIndex=args.indexOf('--output');
  if(live===demo||outputIndex===-1||!args[outputIndex+1])throw Error('Usage: node refresh.mjs --demo|--live --output /private/path/snapshot.json');
  const output=resolve(args[outputIndex+1]);
  // Live PoC must write outside the checked-out repo and never commit or deploy a data feed.
  if(live && (output===resolve(here,'..')||output.startsWith(resolve(here,'..')+'/')))throw Error('Live output must be outside repository');
  let data;
  if(live){
    const key=process.env.TIPSME_API_KEY;
    if(!key)throw Error('TIPSME_API_KEY is not configured');
    data=await collect({request:authenticatedRequest(key)});
  }else{
    data=JSON.parse(await readFile(resolve(here,'snapshot.json'),'utf8'));
    data.generatedAt=new Date().toISOString();
  }
  await writeFile(output+'.tmp',JSON.stringify(data,null,2)+'\n',{mode:0o600});
  await rename(output+'.tmp',output);
  // Log counts only, never keys, team details, odds, or provider payloads.
  console.log(JSON.stringify({mode:data.mode,generatedAt:data.generatedAt,coverage:data.coverage??{available:data.fixtures.length}}));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)) main().catch(error=>{console.error('Refresh failed: '+error.message);process.exitCode=1;});
