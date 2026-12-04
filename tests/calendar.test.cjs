const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const context = {HTMLElement:class {}, customElements:{get:()=>undefined,define:()=>{}},window:{}};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../akureyri-sorphirda-card.js'),'utf8')+'\nObject.assign(globalThis,{SCHEDULE,AREA_NAMES,NEIGHBORHOODS,COMMON_NEIGHBORHOODS,neighborhoodZone,nextCollection,rangeText,statusText,todayISO,AkureyriSorphirdaCard,monthEvents});',context);
const {SCHEDULE,AREA_NAMES,NEIGHBORHOODS,COMMON_NEIGHBORHOODS,neighborhoodZone,nextCollection,rangeText,statusText,todayISO,AkureyriSorphirdaCard}=context;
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

test('classic remains default and both styles accept all zone combinations',()=>{
 const card=Object.create(AkureyriSorphirdaCard.prototype);card._render=()=>{};
 card.setConfig({}); assert.equal(card._config.style,'classic');
 for(const style of ['classic','bubble']) for(const a of Object.keys(SCHEDULE.sorp)) for(const b of Object.keys(SCHEDULE.endurvinnsla)){
  card.setConfig({style,svaedi_sorp:a,svaedi_endurvinnsla:b}); assert.equal(card._config.style,style);
 }
 assert.throws(()=>card.setConfig({style:'unknown'}));
});

 test('every calendar zone has its own area description',()=>{
 for (const [group,zones] of Object.entries(SCHEDULE)) {
  assert.deepEqual(Object.keys(AREA_NAMES[group]),Object.keys(zones));
  for (const zone of Object.keys(zones)) assert.ok(AREA_NAMES[group][zone].trim().length>0);
 }
 assert.equal(AREA_NAMES.sorp.appelsinugult,'Miðbær, Innbær og Naustahverfi');
 assert.notEqual(AREA_NAMES.sorp.appelsinugult,AREA_NAMES.endurvinnsla.appelsinugult);
 const card=Object.create(AkureyriSorphirdaCard.prototype);card._render=()=>{};
 card.setConfig({});assert.equal(card._config.show_area_names,true);
 card.setConfig({show_area_names:false});assert.equal(card._config.show_area_names,false);
 assert.throws(()=>card.setConfig({show_area_names:'false'}));
 });

test('individual neighborhood options match every zone description and common picker maps both calendars',()=>{
 for(const [group,zones] of Object.entries(NEIGHBORHOODS)){
  assert.deepEqual(Object.keys(zones),Object.keys(AREA_NAMES[group]));
  const names=Object.values(zones).flat();assert.equal(new Set(names).size,names.length);
  for(const [zone,list] of Object.entries(zones)){
   for(const name of list){assert.ok(AREA_NAMES[group][zone].includes(name));assert.equal(neighborhoodZone(group,name),zone);}
   assert.equal(list.length>1?list.slice(0,-1).join(', ')+' og '+list.at(-1):list[0],AREA_NAMES[group][zone]);
  }
 }
 assert.equal(neighborhoodZone('sorp','Naustahverfi'),'appelsinugult');
 assert.equal(neighborhoodZone('endurvinnsla','Naustahverfi'),'bleikt');
 assert.equal(neighborhoodZone('sorp','Oddeyrin'),'rautt');
 assert.equal(neighborhoodZone('endurvinnsla','Oddeyrin'),'graent');
 assert.ok(!COMMON_NEIGHBORHOODS.includes('Ártún'));assert.ok(!COMMON_NEIGHBORHOODS.includes('Hagahverfi'));
 for(const name of COMMON_NEIGHBORHOODS)for(const group of Object.keys(NEIGHBORHOODS))assert.ok(neighborhoodZone(group,name));
 assert.equal(AkureyriSorphirdaCard.getStubConfig().type,'custom:akureyri-sorphirda-card');
 assert.equal(typeof AkureyriSorphirdaCard.getConfigElement,'function');
});

test('month data marks only published working days and supports all zones',()=>{
 const cfg={calendar_scope:'home',calendar_colors:'waste',svaedi_sorp:'gult',svaedi_endurvinnsla:'gult'};
 const src={schedule:SCHEDULE};
 assert.equal(context.monthEvents(src,cfg,'2026-12-17').length,2);
 assert.equal(context.monthEvents(src,cfg,'2026-12-19').length,0);
 assert.equal(context.monthEvents(src,cfg,'2026-12-21').length,2);
 assert.equal(context.monthEvents(src,{...cfg,calendar_scope:'all',calendar_colors:'zone'},'2026-12-14').length,2);
 const card=Object.create(AkureyriSorphirdaCard.prototype);card._render=()=>{};
 card.setConfig({style:'calendar',use_integration:true,calendar_scope:'all',calendar_colors:'zone'});
 assert.throws(()=>card.setConfig({calendar_scope:'invalid'}));
});
