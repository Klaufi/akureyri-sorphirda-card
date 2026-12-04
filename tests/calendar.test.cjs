const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const context = {HTMLElement:class {}, customElements:{get:()=>undefined,define:()=>{}},window:{}};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../akureyri-sorphirda-card.js'),'utf8')+'\nObject.assign(globalThis,{SCHEDULE,nextCollection,rangeText,statusText,todayISO,AkureyriSorphirdaCard});',context);
const {SCHEDULE,nextCollection,rangeText,statusText,todayISO,AkureyriSorphirdaCard}=context;
test('all 14 calendars are chronological, valid and non-overlapping',()=>{
 assert.equal(Object.keys(SCHEDULE.sorp).length,6);assert.equal(Object.keys(SCHEDULE.endurvinnsla).length,8);
 for(const group of Object.values(SCHEDULE)) for(const dates of Object.values(group)) {
  let last='';for(const [a,b] of dates){for(const d of [a,b])assert.equal(new Date(d).toISOString().slice(0,10),d);assert.ok(a>last&&b>=a);last=b;}
 }
});
test('all zones across all days of 2026 match inclusive schedule boundaries',()=>{
 for(const [g,zones] of Object.entries(SCHEDULE)) for(const [z,dates] of Object.entries(zones)) for(let d=new Date('2026-01-01');d.getUTCFullYear()===2026;d.setUTCDate(d.getUTCDate()+1)){
  const today=d.toISOString().slice(0,10), e=nextCollection(g,z,today), expected=dates.find(x=>x[1]>=today);
  assert.equal(e?.start,expected?.[0]);assert.equal(e?.end,expected?.[1]);if(e) assert.equal(e.days,(Date.parse(e.start)-Date.parse(today))/86400000);
 }
});
test('yellow and red examples, period expiry, tomorrow and year end',()=>{
 let e=nextCollection('sorp','gult','2026-12-04');assert.equal(e.start,'2026-12-14');assert.equal(e.days,10);
 assert.equal(rangeText(nextCollection('endurvinnsla','gult','2026-12-04')),'17.–21. desember');
 assert.equal(statusText(nextCollection('endurvinnsla','rautt','2026-12-04')),'Tæmingartímabil í gangi');
 assert.equal(nextCollection('endurvinnsla','rautt','2026-12-05').start,'2026-12-30');
 assert.equal(statusText(nextCollection('sorp','gult','2026-12-13')),'Á morgun');
 assert.equal(statusText(nextCollection('sorp','gult','2026-12-14')),'Í dag!');
 assert.equal(nextCollection('sorp','gult','2027-01-01'),null);
 assert.equal(rangeText(nextCollection('endurvinnsla','appelsinugult','2026-04-30')),'30. apríl – 1. maí');
 assert.equal(todayISO(new Date('2026-12-04T00:00:00Z')),'2026-12-04');
});
test('48 configurations and invalid inputs',()=>{
 const card=Object.create(AkureyriSorphirdaCard.prototype);card._render=()=>{};
 for(const a of Object.keys(SCHEDULE.sorp))for(const b of Object.keys(SCHEDULE.endurvinnsla))card.setConfig({svaedi_sorp:a,svaedi_endurvinnsla:b});
 assert.throws(()=>card.setConfig({svaedi_sorp:'graent'}));assert.throws(()=>card.setConfig({columns:3}));assert.throws(()=>card.setConfig({show_images:'false'}));
});
