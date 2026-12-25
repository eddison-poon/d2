import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chooseFixtures, normalize, collect, summarizeH2H } from './refresh.mjs';
const now=Date.parse('2026-12-24T12:00:00Z');
const f=(id,time='2026-12-24T13:00:00Z')=>({id,kickoffUtc:time,status:'scheduled',isHkjc:true,home:{nameOriginal:'示範主隊'},away:{nameOriginal:'示範客隊'},competition:{nameOriginal:'示範聯賽'}});
const list=data=>({data,meta:{totalPages:1}});
const row=(home='1.50',draw='3.80',away='5.20',recordedUtc='2026-12-24T11:59:00Z')=>({home,draw,away,recordedUtc});
const board=(id,rows=[row()])=>({data:{matchId:id,bookmakerId:1,matchResult:rows}});
test('select chronological scheduled HKJC fixtures, cap three',()=>assert.deepEqual(chooseFixtures(list([f(3,'2026-12-24T17:00:00Z'),f(2),f(4,'2026-12-24T20:00:00Z'),f(1,'2026-12-24T12:30:00Z'),{...f(5),isHkjc:false},{...f(6),status:'live'}]),now).map(x=>x.id),[1,2,3]));
test('select latest full-time HAD snapshot, not previous price',()=>assert.deepEqual(normalize(f(1),board(1,[row('1.51'),row('1.40','4','6','2026-12-24T11:00:00Z')]),now).had,[1.51,3.8,5.2]));
test('latest quote missing/suspended: no previous quote fallback',()=>assert.equal(normalize(f(1),board(1,[row(null),row('1.40','4','6','2026-12-24T11:00:00Z')]),now),null));
test('missing market vs malformed board are distinguished',()=>{assert.equal(normalize(f(1),board(1,[]),now),null);assert.throws(()=>normalize(f(1),board(2),now),/Unexpected/)});
test('original Chinese team names required; no translation',()=>{assert.equal(normalize(f(1),board(1),now).homeTeam.name_ch,'示範主隊');assert.throws(()=>normalize({...f(1),home:{name:'English'}},board(1),now),/Chinese/)});
test('invalid timestamp and partial fixture listing fail closed',()=>{assert.throws(()=>normalize(f(1),board(1,[row('1.5','4','5',null)]),now),/Undated/);assert.throws(()=>chooseFixtures({data:[f(1)],meta:{totalPages:2}},now),/Incomplete/)});
test('injected API integration checks exact market, cutoffs and qualifying H2H requests',async()=>{
 const calls=[];
 const result=await collect({now,request:async path=>{
   calls.push(path);if(path.startsWith('/matches?'))return list([f(1),f(2),f(3)]);
   const id=Number(path.match(/matches\/(\d+)/)[1]);
   if(path.includes('/h2h?'))return h2h(id,[meeting('示範主隊','示範客隊','3-0(1-0)')]);
   return board(id,[row(['','1.50','2.00','2.01'][id])]);
 }});
 assert.equal(calls.length,6);
 assert.ok(calls.slice(1,4).every(x=>x.includes('/odds/hkjc?markets=matchResult')));
 assert.equal(calls.filter(x=>x.includes('/h2h?')).length,2);
 assert.ok(!calls.some(x=>x.includes('matches/3/h2h')));
 assert.equal(result.coverage.checked,3);
 assert.equal(result.coverage.h2hAvailable,2);
 assert.deepEqual(result.fixtures.map(x=>x.had[0]),[1.5,2]);
 assert.ok(result.fixtures.every(x=>x.h2h.homeWins===1));
});
test('request failure does not produce an empty success snapshot',async()=>{await assert.rejects(collect({now,request:async()=>{throw Error('HTTP 429')}}),/429/)});

const meeting=(homeTeam,awayTeam,score,date='2024-12-01',matchId=0)=>({matchId,date,competition:'示範聯賽',homeTeam,awayTeam,score,outcome:{result:'負'}});
const h2h=(id,meetings)=>({data:{matchId:id,meetings}});
const normalized=()=>normalize(f(1),board(1),now);
test('H2H home win, reverse away win, reverse current-home win and draw use score not outcome label',()=>{
 const out=summarizeH2H(normalized(),h2h(1,[
  meeting('示範主隊','示範客隊','2-0(1-0)','2024-12-01'),
  meeting('示範客隊','示範主隊','2-1(1-0)','2024-12-02'),
  meeting('示範客隊','示範主隊','0-3(0-1)','2024-12-03'),
  meeting('示範主隊','示範客隊','1-1','2024-12-04')
 ]),now);
 assert.deepEqual(out,{status:'ok',total:4,homeWins:2,draws:1,awayWins:1,skipped:0});
});
test('H2H excludes duplicate zero-placeholder ID rows, wrong teams, invalid score and future dates',()=>{
 const record=meeting('示範主隊','示範客隊','2-0');
 const out=summarizeH2H(normalized(),h2h(1,[record,record,meeting('不同球隊','示範客隊','3-0','2024-12-02'),meeting('示範主隊','示範客隊','取消','2024-12-03'),meeting('示範主隊','示範客隊','2-0','2027-01-01')]),now);
 assert.deepEqual(out,{status:'partial',total:1,homeWins:1,draws:0,awayWins:0,skipped:4});
});
test('H2H empty or uncountable source records are unavailable rather than shown as zero meetings',()=>{
 assert.equal(summarizeH2H(normalized(),h2h(1,[]),now).status,'unavailable');
 assert.equal(summarizeH2H(normalized(),h2h(1,[meeting('示範主隊','示範客隊','-')]),now).status,'unavailable');
 assert.throws(()=>summarizeH2H(normalized(),h2h(2,[]),now),/Unexpected/);
});
test('H2H request errors retain odds and stop further historical calls',async()=>{
 const calls=[];const result=await collect({now,request:async path=>{
   calls.push(path);if(path.startsWith('/matches?'))return list([f(1),f(2),f(3)]);
   const id=Number(path.match(/matches\/(\d+)/)[1]);
   if(path.includes('/h2h?'))throw Error('HTTP 429');
   return board(id);
 }});
 assert.equal(result.fixtures.length,3);
 assert.equal(result.coverage.h2hChecked,1);
 assert.equal(result.coverage.h2hAvailable,0);
 assert.ok(result.fixtures.every(x=>x.h2h.status==='unavailable'));
 assert.equal(calls.length,5);
});
