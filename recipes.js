/* Shared recipe catalogue. Source data is kept unchanged. */
const recipeCategories = {'Drones':['Drones','Bees'],'Drone Bays':['Drone Bays'],'Utility Equipment':['Utility Modules'],'Station Equipment':['Station equipment']};
const recipePages = ['Printing','Mining Lasers','Engines','Drones','Drone Bays','Utility Equipment','Station Equipment','Ships','Containers','Blueprints','Equipment Upgrades'];
const recipePrefs = saved.recipePrefs || (saved.recipePrefs = {});
const recipeColumns = ['Tier','Ingredients','Crafting time','Fee','XP','XP / fee','XP / hour','Faction','Skill','Performance'];
function recipeTier(r) { return r.tier ?? Number(r.name.match(/\bT([1-4])\b/)?.[1] || 0); }
let catalogueCache;
function catalogue() {
    if(catalogueCache) return catalogueCache;
    const prints = D.printing.map(r => ({...r, page:'Printing',kind:'printed',talent:'Printer'}));
    const parts = D.fabrication_recipes.map(r => ({...r,page:r.category==='Mining lasers'?'Mining Lasers':r.category==='Engines'?'Engines':Object.keys(recipeCategories).find(k=>recipeCategories[k].includes(r.category)),kind:r.category==='Mining lasers'?'laser':'fabricated',talent:'Fabricator'}));
    const ships = D.blueprints.flatMap(b => { const m=D.ships.find(s=>s.name===b.model); return m?[{...m,...b,name:b.craft,page:m.category==='Containers'?'Containers':'Ships',kind:'ship',base_fee_c:0,talent:'Shipwright',base_seconds:m.construction_hours*3600,inputs_m3:m.construction_materials_m3,inputs_items:{...m.construction_items,[b.name]:1}}]:[]; });
    const blueprints = D.blueprints.map(b=>({...b,page:'Blueprints',kind:'blueprint',talent:'Blueprint Engineer',base_seconds:b.seconds,base_fee_c:b.fee,inputs_items:Object.fromEntries(Object.entries(b.requirements).filter(([name])=>!isRefinedName(name))),inputs_m3:Object.fromEntries(Object.entries(b.requirements).filter(([name])=>isRefinedName(name))),tier:D.ships.find(m=>m.name===b.model)?.tier}));
    return catalogueCache = [...prints,...parts,...ships,...blueprints];
}
function recipeInputs(r) { return [...Object.entries(r.inputs_m3||{}).map(([name,q])=>[name,q,'m³']),...Object.entries(r.inputs_items||{}).map(([name,q])=>[name,q,'items'])]; }
function recipeLink(name) { const r=catalogue().find(x=>x.name===name); const page=r?.page || (D.resources.includes(name)||D.alloys.some(a=>a.name===name)||D.refining.products[name]||name==='Water'?'Resources & Refining':null); return page?`<a href="${esc(wikiHref(page,name))}" data-ingredient="${esc(name)}" data-target-page="${esc(page)}">${esc(name)}</a>`:esc(name); }
function recipeXP(r) { return r.talent==='Fabricator' && Number.isFinite(r.base_seconds)?r.base_seconds/120:null; }
function recipeValue(r,c) {
    const xp=recipeXP(r), cost=Number.isFinite(r.base_fee_c)?(r.page==='Blueprints'?r.base_fee_c:fee(r.base_fee_c)):null;
    const seconds=Number.isFinite(r.base_seconds)?duration(r.base_seconds,r.talent):null;
    switch(c){case 'Tier':return recipeTier(r)||null;case 'Crafting time':return seconds;case 'Fee':return cost;case 'XP':return xp;case 'XP / fee':return xp!==null&&cost>0?xp/cost:null;case 'XP / hour':return xp!==null&&seconds>0?xp*3600/seconds:null;case 'Faction':return r.faction==='Veyra'?'Veyran':r.faction||'Not specified';case 'Skill':return r.requiredLevel??null;case 'Performance':return r.fixedLaser?.rate??r.mining_rate_m3_s??r.integrated_drive??r.seconds_per_distance??r.depth??null;default:return r.name;}
}
function recipeCell(r,c) {
    if(c==='Ingredients') return recipeInputs(r).map(([name,q,u])=>`${f(q,2)} ${u} ${recipeLink(name)}`).join('<br>')||' - ';
    if(c==='Performance') return esc([r.fixedLaser?`${r.fixedLaser.name}: ${r.fixedLaser.rate} m³/s`:null,r.mining_rate_m3_s!==undefined?`${f(r.mining_rate_m3_s,3)} m³/s`:null,r.seconds_per_distance!==undefined?`${r.seconds_per_distance} s/distance`:null,r.depth?`${r.depth} m³/slot`:null,r.cartridge||null].filter(Boolean).join(' · ')||' - ');
    const v=recipeValue(r,c); if(v===null)return ' - '; if(c==='Crafting time')return time(v);if(c==='Tier')return 'T'+v;if(c==='Fee')return f(v)+'c';if(c==='Skill')return esc((r.requiredSkill||'')+' '+v);return esc(typeof v==='number'?f(v,2):v);
}
function isRefinedName(name) {return D.resources.includes(name)||name==='Water'||D.alloys.some(x=>x.name===name)||Object.hasOwn(D.refining.products,name);}
function recipePerformance(r) {
    const s=r.spec||{},parts=[];
    if(r.kind==='ship') {
        if(r.cargo_slots)parts.push(`${r.cargo_slots} cargo slots x ${r.depth??r.slot_depth_m3} m3 = ${r.cargo_slots*(r.depth??r.slot_depth_m3)} m3`);
        if(r.utility_slots)parts.push(`${r.utility_slots} utility slot(s)`);
        if(r.drone_bays)parts.push(`${r.drone_bays} drone bay mount(s)`);
        if(r.mining_mounts)parts.push(`${r.mining_mounts} laser mount(s)`);
        if(r.integrated_drive)parts.push(`Integrated drive: ${r.integrated_drive} s/distance`);
        else if(!r.remote_only)parts.push(`Hull travel time multiplier: x${r.travel_multiplier}`);
        if(r.packed_m3)parts.push(`Packaged: ${r.packed_m3} m3`);
        if(r.non_ore_depth_multiplier<1)parts.push(`Non-ore slot capacity: ${r.non_ore_depth_multiplier*100}% after cargo bonuses`);
    }
    if(s.type==='ore_purifier')parts.push(`Removes ${s.wastePercent}% of waste, not of the total ore. Only the first equipped purifier applies.`);
    if(s.type==='dust_collector')parts.push(`Collects ${s.rate} m3/s before shared-power adjustment. Highest eligible collector tier is used.`);
    if(s.capacity)parts.push(`${s.capacity} ${s.type==='drone_bay'?'drones':'m3 capacity'}`);
    if(s.timePerDistance)parts.push(`${s.timePerDistance} s/distance`);
    if(s.type==='bee')parts.push(`Mines ${s.rate} m3/s. Flight uses ${s.fuelPerDistance*100}% of a Nuclear Fuel Cartridge per distance from the carrier. Mining consumes no fuel.`);
    else if(s.fuelPerDistance)parts.push(`${s.fuelPerDistance} m3 fuel/distance${s.fuelCapacity!==undefined?`; tank ${s.fuelCapacity} m3`:''}`);
    if(r.id==='delivery_drone')parts.push('Single use. 50 m3 cargo, 15 seconds per distance, 5 m3 Liquid Hydrogen or Methane tank, 0.05 m3 fuel per distance. 100 m3 packed. Unused fuel and undeliverable cargo are lost.');
    if(s.autoLaunch)parts.push('Supports Auto Launch and manual partial dispatch');
    if(s.type==='cargo_expansion')parts.push('Adds 100% of base slot depth and 50% of base travel time per expansion; matching ship tier required.');
    return parts.map(x=>`<p>${esc(x)}</p>`).join('');
}
function recipeDetail(r) {
    const bp=r.page==='Blueprints',build=r.kind==='ship';
    const fuelless=build && String(r.specialization||'').startsWith('fuelless');
    const description=fuelless?`Fuelless shuttle. Flies without fuel up to ${r.travel_limit} distance per leg at ${r.integrated_drive} seconds per distance.${r.ship_type==='boomerang'?' Project deliveries return to the departure station; station relocation requires empty cargo.':''}`:(r.description||'');
    return `<p>${esc(description)}</p>${recipeRestrictions(r)}${recipePerformance(r)}${r.page==='Mining Lasers'?`<p>Mining level required: ${r.mining_level_required}. Lower-tier laser speed penalties have been removed.</p>`:''}${r.fixedLaser?`<p>Integrated ${esc(r.fixedLaser.name)}: ${f(r.fixedLaser.rate,4)} m3/s before talents and tuning.</p>`:''}<h3>Direct ingredients</h3>${recipeCell(r,'Ingredients')}<p>Base time: ${time(r.base_seconds)} | With your talents: ${recipeCell(r,'Crafting time')}</p><p>${build?'Shipyard construction fee: 0 credits. Blueprint acquisition is separate.':`Base fee: ${f(r.base_fee_c)} credits | With your talents: ${recipeCell(r,'Fee')}`}</p>${bp?`<p>Method: ${esc(r.method)}. ${r.method==='Copy'?'Requires an existing source craft, container or deployable, as specified by the in-game blueprint job. The source is retained, not an ingredient consumed by this estimate.':'Consumes the listed source blueprint and specialization materials.'}</p><p>${r.copy_accepts_specialized_deployables?'A completed specialized deployable in this family can also copy this base blueprint. ':''}${r.npcSold?`NPC blueprint price: ${f(r.npcPrice)} credits.`:'Not sold by NPCs in this catalog. Use the player market or the shipyard.'} Blueprint fees are not discounted by Industrialist.</p>`:''}${r.upgrade?`<p>Next-tier blueprint research from ${esc(r.upgrade.source)}: ${r.upgrade.count} x ${recipeLink(r.upgrade.item)} plus ${f(r.upgrade.fee)} credits. This is different from copying an already-owned craft.</p>`:''}${r.kind?cartButton(r.kind,r.name):''}`;
}

function recipeBrowser() {
    if(!recipePages.includes(active))return '';
    const p=recipePrefs[active]||(recipePrefs[active]={view:'Table',tier:'All',sort:'Name',direction:'asc',faction:'All',cols:['Tier','Ingredients','Crafting time','Fee','XP']});
    const all=catalogue(); let rows=active==='Equipment Upgrades'?all.filter(r=>r.inputs_items&&Object.keys(r.inputs_items).some(k=>all.some(x=>x.kind==='fabricated'||x.kind==='laser'?x.name===k:false))):all.filter(r=>r.page===active);
    const tabs=active==='Ships'?['Ships','Drones','Deployables']:active==='Blueprints'?['T1','T2','T3','T4','Containers','Deployables']:active==='Equipment Upgrades'?['Mining Lasers','Engines','Drone Bays']:[];
    if(tabs.length&&!tabs.includes(p.tab))p.tab=tabs[0];
    if(active==='Ships')rows=shipRows(rows.filter(r=>r.category===p.tab),p);
    if(active==='Blueprints')rows=rows.filter(r=>{const m=D.ships.find(s=>s.name===r.model);return ['Containers','Deployables'].includes(p.tab)?m?.category===p.tab:!['Containers','Deployables'].includes(m?.category)&&'T'+recipeTier(r)===p.tab;});
    if(active==='Equipment Upgrades')rows=rows.filter(r=>r.page===p.tab);
    const tabBar=tabs.length?`<div class="recipe-tabs">${tabs.map(t=>`<button class="action ${p.tab===t?'chosen':''}" data-recipe-tab="${t}" aria-pressed="${p.tab===t}">${t}</button>`).join('')}</div>`:'';
    const factions=['Veyran','Directorate'];const q=$('search').value.toLowerCase();
    rows=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q)&&(p.tier==='All'||String(recipeTier(r))===p.tier)&&(p.faction==='All'||(!r.faction||(r.faction==='Veyra'?'Veyran':r.faction)===p.faction)));
    rows.sort((a,b)=>{const x=recipeValue(a,p.sort),y=recipeValue(b,p.sort);if(x==null)return y==null?0:1;if(y==null)return -1;return (typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y)))*(p.direction==='desc'?-1:1);});
    const select=(key,label,values)=>`<label>${label}<select data-recipe-pref="${key}">${values.map(v=>`<option value="${esc(v)}" ${p[key]===v?'selected':''}>${esc(v==='asc'?'Ascending':v==='desc'?'Descending':v)}</option>`).join('')}</select></label>`;
    const controls=`<div class="fields">${select('view','View',['Table','Expandable','Cards'])}${select('tier','Tier',['All','1','2','3','4'])}${select('faction','Faction',['All',...factions])}${select('sort','Sort',['Name',...recipeColumns.filter(c=>c!=='Ingredients')])}${select('direction','Direction',['asc','desc'])}</div><details id="visible-columns" ${p.columnsOpen?'open':''}><summary>Visible columns</summary><div class="column-options">${recipeColumns.map(c=>`<label><span><input type="checkbox" data-recipe-column="${esc(c)}" ${p.cols.includes(c)?'checked':''}> ${esc(c)}</span></label>`).join('')}</div></details><p class="small muted">${rows.length} results · XP / fee excludes ingredients. Fabrication XP uses base time. Missing values are not estimated.</p>`;
    const tableView=p.view==='Table'&&active!=='Blueprints'&&active!=='Equipment Upgrades';
    const body=tableView?`<div class="scroll"><table class="${active==='Ships'?'ship-recipe-table':''}"><thead><tr><th>Recipe</th>${p.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td><details data-recipe-key="${esc(r.name)}"><summary>${esc(r.name)}</summary>${recipeDetail(r)}</details>${shipSpecialization(r)}</td>${p.cols.map(c=>`<td>${recipeCell(r,c)}</td>`).join('')}</tr>${r.variantOptions?.length?`<tr class="specialty-row" data-specialty-row="${esc(r.baseModel)}" ${chosenVariant(r)?'':'hidden'}><td colspan="${p.cols.length+1}">${variantContent(r,p)}</td></tr>`:''}`).join('')}</tbody></table></div>`:`${expandControls()}<div class="${p.view==='Cards'?'recipe-cards':''}">${rows.map(r=>{const b=p.cols.map(c=>`<p><b>${esc(c)}:</b> ${recipeCell(r,c)}</p>`).join('')+recipeDetail(r);const controls=shipSpecialization(r)+(r.variantOptions?.length?`<div class="specialty-row" data-specialty-row="${esc(r.baseModel)}" ${chosenVariant(r)?'':'hidden'}>${variantContent(r,p)}</div>`:'');return p.view==='Cards'?`<article class="recipe-card" data-recipe-key="${esc(r.name)}"><h3>${esc(r.name)}</h3>${b}${controls}</article>`:`<div class="recipe-group" data-recipe-key="${esc(r.name)}">${itemDetails(esc(r.name),b)}${controls}</div>`;}).join('')}</div>`;
    return panel(active,(active==='Containers'?containerIntroduction():'')+tabBar+controls+(active==='Equipment Upgrades'?'<p>Recipes containing fabricated equipment as inputs; not all are tier upgrades.</p>':'')+body);
}
function bindRecipeBrowser(){bindSpecializations();const columns=$('visible-columns');if(columns)columns.ontoggle=()=>{recipePrefs[active].columnsOpen=columns.open;save();};document.querySelectorAll('[data-recipe-tab]').forEach(e=>e.onclick=()=>{recipePrefs[active].tab=e.dataset.recipeTab;save();render();});document.querySelectorAll('[data-recipe-pref]').forEach(e=>e.onchange=()=>{recipePrefs[active][e.dataset.recipePref]=e.value;save();render();});document.querySelectorAll('[data-recipe-column]').forEach(e=>e.onchange=()=>{const p=recipePrefs[active];p.columnsOpen=columns.open;p.cols=e.checked?[...p.cols,e.dataset.recipeColumn]:p.cols.filter(c=>c!==e.dataset.recipeColumn);save();render();});document.querySelectorAll('[data-ingredient]').forEach(e=>e.onclick=event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();wikiNavigate(e.dataset.targetPage,wikiEntrySlug(e.dataset.targetPage,e.dataset.ingredient));});}

function shipRows(rows,p) {
    p.specializations ||= {};
    return rows.filter(r=>!r.specialization).map(base=>({...base,
        variantOptions:rows.filter(r=>r.model===base.model&&r.specialization),baseModel:base.model}));
}
function chosenVariant(r) {
    return r.variantOptions?.find(v=>v.name===recipePrefs.Ships?.specializations?.[r.baseModel]);
}
function shipSpecialization(r) {
    if(active!=='Ships'||!r.variantOptions?.length)return '';
    const chosen=chosenVariant(r);
    return `<div class="specialization-controls"><label><input type="checkbox" data-specialize="${esc(r.baseModel)}" ${chosen?'checked':''}> Enable specialization</label></div>`;
}
function variantContent(r,p) {
    const chosen=chosenVariant(r);
    if(!chosen)return '';
    return `<div class="specialty-content"><label>Specialty <select data-specialty-choice="${esc(r.baseModel)}">${r.variantOptions.map(v=>`<option value="${esc(v.name)}" ${v.name===chosen.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select></label><h3>${esc(chosen.name)}</h3>${p.cols.filter(c=>c!=='Ingredients').map(c=>`<p><b>${esc(c)}:</b> ${recipeCell(chosen,c)}</p>`).join('')}${recipeDetail(chosen)}</div>`;
}
function bindSpecializations(){
    if(active!=='Ships')return;
    const p=recipePrefs.Ships;
    function change(model,value){
        p.specializations[model]=value;save();
        const row=[...document.querySelectorAll('[data-specialty-row]')].find(e=>e.dataset.specialtyRow===model);
        const base=shipRows(catalogue().filter(r=>r.page==='Ships'),p).find(r=>r.baseModel===model);
        if(!row||!base)return;
        const target=row.tagName==='TR'?row.firstElementChild:row;
        row.hidden=!chosenVariant(base);
        target.innerHTML=unit(variantContent(base,p));
        bindCartControls(target);
        bindIngredientLinks(target);
        wikiDecorate();
        const select=target.querySelector('[data-specialty-choice]');
        if(select)select.onchange=()=>change(model,select.value);
    }
    document.querySelectorAll('[data-specialize]').forEach(e=>e.onchange=()=>change(e.dataset.specialize,e.checked?catalogue().find(r=>r.page==='Ships'&&r.model===e.dataset.specialize&&r.specialization)?.name:null));
    document.querySelectorAll('[data-specialty-choice]').forEach(e=>e.onchange=()=>change(e.dataset.specialtyChoice,e.value));
}
function bindIngredientLinks(root){root.querySelectorAll('[data-ingredient]').forEach(e=>e.onclick=event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();wikiNavigate(e.dataset.targetPage,wikiEntrySlug(e.dataset.targetPage,e.dataset.ingredient));});}
