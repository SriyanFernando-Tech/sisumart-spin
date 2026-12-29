import test from 'node:test'
import assert from 'node:assert/strict'
import {day,remaining} from '../lib/dateUtils.js'
import {getSpinResult,destination,segments,RELOAD_20,DATA_1_5GB,PASS,INACTIVE_50,INACTIVE_100} from '../lib/spinLogic.js'
import {readHistory,saveHistory} from '../lib/localStorage.js'
test('Colombo midnight',()=>{const midnight=Date.parse('2026-12-31T18:30:00Z');assert.equal(day(midnight-1),'2026-12-31');assert.equal(remaining(midnight-1),'00:00:01');assert.equal(day(midnight),'2027-01-01')})
test('required deterministic results and priority',()=>{for(let n=1;n<=110;n++){const expected=n%10===0?RELOAD_20:n%11===0?DATA_1_5GB:PASS;assert.equal(getSpinResult(n),expected)}assert.equal(getSpinResult(110),RELOAD_20)})
test('pointer destination selects only active matching outcomes',()=>{let angle=0;for(let n=1;n<=110;n++){const result=getSpinResult(n),next=destination(angle,result,n);assert.ok(next-angle>=2160&&next-angle<2520);const idx=Math.round(((360-next%360)%360)/36)%10;assert.equal(segments[idx],result);assert.notEqual(result,INACTIVE_50);assert.notEqual(result,INACTIVE_100);angle=next}})
test('invalid, persisted and unavailable storage',()=>{let raw='broken';globalThis.localStorage={getItem:()=>raw,setItem:(_,v)=>raw=v};assert.deepEqual(readHistory().rows,[]);const rows=[{date:'2026-12-28',result:'pass'}];saveHistory(rows);assert.deepEqual(readHistory().rows[0].result,PASS);delete globalThis.localStorage;assert.equal(readHistory().temporary,true);assert.deepEqual(readHistory().rows[0].date,'2026-12-28')})

