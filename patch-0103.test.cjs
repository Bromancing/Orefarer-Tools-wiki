'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const D=require('../data.json'),C=require('../catalog-0.10.2.json'),M=require('../mechanics.js');
const results=[];
const check=(name,fn)=>{fn();results.push({name,status:'passed'});console.log('PASS',name);};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const bp=name=>{const b=D.blueprints.find(x=>x.name===name);assert.ok(b,name);return b;};
check('Separate base-client and patched-version provenance',()=>{assert.equal(D.game_version,'0.10.3');assert.equal(D.source.version,'0.10.2');assert.equal(C.source.version,'0.10.2');assert.equal(D.source.effectiveVersion,'0.10.3');});
check('All 611 blueprints retained',()=>assert.equal(D.blueprints.length,C.blueprints.length));
check('All material specialization crystal costs match family and tier',()=>{
 for(const b of D.blueprints.filter(b=>b.method==='Specialize')){
  const expected=b.model_type==='deployable'?25:(['porter','boomerang','tender'].includes(b.model_type)?7:12)*b.tier;
  assert.equal(b.requirements[b.crystal_name],expected,b.name);
  assert.ok(!Object.keys(b.requirements).some(k=>D.resources.includes(k)||D.alloys.some(a=>a.name===k)),b.name);
 }
});
check('Mining specializations use exactly 10 heads per constituent at every tier',()=>{
 for(const b of D.blueprints.filter(b=>b.material_specialization&&['mining','buscador','narwal','dart'].includes(b.model_type))){
  const heads=Object.entries(b.requirements).filter(([k])=>k.endsWith(' Laser Head'));
  const alloy=D.alloys.find(a=>a.id===b.material_specialization);
  assert.equal(heads.length,alloy?2:1,b.name);for(const [k,v]of heads)assert.equal(v,10,b.name+' '+k);
 }
});
check('T2 examples: 14 shuttle and 24 mining/Atlas crystals',()=>{
 assert.equal(bp('Iron Porter II Blueprint').requirements['Iron Crystals'],14);
 assert.equal(bp('Iron Atlas II Blueprint').requirements['Iron Crystals'],24);
 assert.equal(bp('Iron Delver II Blueprint').requirements['Iron Crystals'],24);
 assert.equal(bp('Iron Delver II Blueprint').requirements['Iron Laser Head'],10);
});
check('Alloy matching crystals and two constituent heads',()=>assert.deepEqual(bp('Steel Buscador III Blueprint').requirements,{'Buscador III Blueprint':1,'Steel Crystals':36,'Iron Laser Head':10,'Carbon Laser Head':10}));
check('Ice and deployable crystal mapping uses source material',()=>{
 const ice=D.blueprints.find(b=>b.material_specialization==='water'&&b.tier===2);assert.ok(ice);assert.equal(ice.requirements['Engine Crystals'],ice.specialization_crystals_per_tier*2);
 assert.equal(bp('Iron Deployable Refinery Blueprint').requirements['Iron Crystals'],25);
 for(const b of D.blueprints.filter(x=>x.model_type==='deployable'&&x.method==='Specialize'))assert.equal(b.specialization_crystals_total,25);
});
check('Fuelless Porter blueprint cartridges halved, Boomerang unchanged',()=>{
 for(const b of D.blueprints.filter(x=>x.specialization==='fuelless')){
  const count=(b.model_type==='porter'?25:50)*b.tier;
  assert.equal(b.requirements[b.cartridge_name],count,b.name);assert.equal(b.cartridges_total,count);
 }
});
check('Combined Fuelless/material variant retains proper source blueprint',()=>{
 const b=bp('Iron Fuelless Porter II Blueprint');assert.deepEqual(b.requirements,{'Fuelless Porter II Blueprint':1,'Iron Crystals':14});assert.equal(b.cartridges_total,50);
});
check('Specialized deployables may copy base blueprints',()=>{
 const b=bp('Deployable Refinery Blueprint');assert.equal(b.copy_accepts_specialized_deployables,true);assert.ok(b.copy_source_models.includes('Deployable Refinery \u00b7 Iron'));
});
check('Crystal items resolve but are not fabricated',()=>{
 assert.equal(D.crystal_items.length,17);
 for(const c of D.crystal_items){assert.equal(D.item_names[c.id],c.name);assert.ok(!D.fabrication_recipes.some(f=>f.name===c.name));}
});
check('Same-rarity used Rare reroll has 7% recharge chance',()=>{
 const t=M.tuning(3,3,1,true);near(t.p,.07);near(t.probability,.07);assert.equal(t.reserve,5);assert.equal(t.rechargeOnly,true);
});
check('Epic used reroll is permitted with 0.1% recharge chance',()=>{const t=M.tuning(5,5,10,true);near(t.p,.001);near(t.probability,1-.999**10);assert.equal(t.reserve,50);});
check('Low selected target cannot bypass current-rarity recharge threshold',()=>{const t=M.tuning(4,1,1,true);near(t.p,.02);assert.equal(t.effectiveTarget,4);});
check('Unused already-met target still costs zero',()=>{const t=M.tuning(3,3,10,false);assert.equal(t.reserve,0);assert.equal(t.alreadyMet,true);});
check('Reroll below current leaves rarity and usage intact',()=>assert.deepEqual(M.tuningRoll(3,900,2),{rank:3,used:900,restored:false}));
check('Matching or higher reroll resets usage',()=>{assert.deepEqual(M.tuningRoll(3,900,3),{rank:3,used:0,restored:true});assert.deepEqual(M.tuningRoll(3,900,4),{rank:4,used:0,restored:true});});
check('Used reroll with zero allowed attempts cannot recharge',()=>{const t=M.tuning(3,3,0,true);assert.equal(t.probability,0);assert.equal(t.reserve,0);assert.equal(t.crystals,0);});
check('Next-tier material carryover charges 12 crystals and no heads',()=>{
 const r=M.specializationCarryover({oldTier:2,newTier:3,crystalName:'Iron Crystals',crystalsPerTier:12,keepMaterial:true});assert.deepEqual(r.inputs,{'Iron Crystals':12});
});
check('Combined shuttle carryover charges only 7 crystals and 25 LH cartridges',()=>{
 const r=M.specializationCarryover({oldTier:2,newTier:3,crystalName:'Iron Crystals',crystalsPerTier:7,cartridgeName:'Liquid Hydrogen Cartridge',cartridgesPerTier:25,keepMaterial:true,keepFuelless:true});assert.deepEqual(r.inputs,{'Iron Crystals':7,'Liquid Hydrogen Cartridge':25});assert.deepEqual(r.returns,{});
});
check('Dropping Fuelless refunds cartridges and may retain material',()=>{
 const r=M.specializationCarryover({oldTier:2,newTier:3,crystalName:'Iron Crystals',crystalsPerTier:7,cartridgeName:'Nuclear Fuel Cartridge',cartridgesPerTier:50,keepMaterial:true,keepFuelless:false,scrapRank:45});assert.deepEqual(r.inputs,{'Iron Crystals':7});assert.deepEqual(r.returns,{'Nuclear Fuel Cartridge':75});
});
check('Scrap Handler refund floor, cap and explicitly unconfirmed rounding',()=>{
 near(M.cartridgeRecovery(25,0).count,7.5);near(M.cartridgeRecovery(100,45).count,75);near(M.cartridgeRecovery(100,999).count,75);assert.equal(M.cartridgeRecovery(25,0).roundingUnconfirmed,true);
});
check('Skip-tier carryover rejected',()=>assert.ok(M.specializationCarryover({oldTier:1,newTier:3}).error));
fs.writeFileSync(path.join(__dirname,'patch-0103-results.json'),JSON.stringify({groups:results.length,results},null,2)+'\n');
console.log(results.length+' patch test groups passed.');
