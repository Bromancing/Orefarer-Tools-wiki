/* Shared recipe catalogue. Source data is kept unchanged. */
const recipeCategories = {'Drones':['Drones','Bees'],'Drone Bays':['Drone Bays'],'Utility Equipment':['Utility Modules'],'Station Equipment':['Station equipment']};
const recipePages = ['Printing','Mining Lasers','Engines','Drones','Drone Bays','Utility Equipment','Station Equipment','Ships','Blueprints','Equipment Upgrades'];
const recipePrefs = saved.recipePrefs || (saved.recipePrefs = {});
const recipeColumns = ['Tier','Ingredients','Crafting time','Fee','XP','XP / fee','XP / hour','Faction','Skill','Performance'];
function recipeTier(r) { return r.tier ?? Number(r.name.match(/\bT([1-4])\b/)?.[1] || 0); }
let catalogueCache;
function catalogue() {
    if(catalogueCache) return catalogueCache;
    const prints = D.printing.map(r => ({...r, page:'Printing',kind:'printed',talent:'Printer'}));
    const parts = D.fabrication_recipes.map(r => ({...r,page:r.category==='Mining lasers'?'Mining Lasers':r.category==='Engines'?'Engines':Object.keys(recipeCategories).find(k=>recipeCategories[k].includes(r.category)),kind:r.category==='Mining lasers'?'laser':'fabricated',talent:'Fabricator'}));
    const ships = D.blueprints.flatMap(b => { const m=D.ships.find(s=>s.name===b.model); return m?[{...m,...b,name:b.craft,page:'Ships',kind:'ship',talent:'Shipwright',base_seconds:m.construction_hours*3600,inputs_m3:m.construction_materials_m3,inputs_items:{...m.construction_items,[b.name]:1}}]:[]; });
    const blueprints = D.blueprints.map(b=>({...b,page:'Blueprints',talent:'Blueprint Engineer',base_seconds:b.seconds,base_fee_c:b.fee,inputs_items:b.requirements,tier:D.ships.find(m=>m.name===b.model)?.tier}));
    return catalogueCache = [...prints,...parts,...ships,...blueprints];
}
function recipeInputs(r) { return [...Object.entries(r.inputs_m3||{}).map(([name,q])=>[name,q,'m³']),...Object.entries(r.inputs_items||{}).map(([name,q])=>[name,q,'items'])]; }
function recipeLink(name) { const r=catalogue().find(x=>x.name===name); const page=r?.page || (D.resources.includes(name)||D.alloys.some(a=>a.name===name)||D.refining.products[name]||name==='Water'?'Resources & Refining':null); return page?`<a href="#" data-ingredient="${esc(name)}" data-target-page="${esc(page)}">${esc(name)}</a>`:esc(name); }
function recipeXP(r) { return r.talent==='Fabricator' && Number.isFinite(r.base_seconds)?r.base_seconds/120:null; }
function recipeValue(r,c) {
    const xp=recipeXP(r), cost=Number.isFinite(r.base_fee_c)?(r.page==='Blueprints'?r.base_fee_c:fee(r.base_fee_c)):null;
    const seconds=Number.isFinite(r.base_seconds)?duration(r.base_seconds,r.talent):null;
    switch(c){case 'Tier':return recipeTier(r)||null;case 'Crafting time':return seconds;case 'Fee':return cost;case 'XP':return xp;case 'XP / fee':return xp!==null&&cost>0?xp/cost:null;case 'XP / hour':return xp!==null&&seconds>0?xp*3600/seconds:null;case 'Faction':return r.faction==='Veyra'?'Veyran':r.faction||'Not specified';case 'Skill':return r.requiredLevel??null;case 'Performance':return r.fixedLaser?.rate??r.mining_rate_m3_s??r.integrated_drive??r.seconds_per_distance??r.depth??null;default:return r.name;}
}
function recipeCell(r,c) {
    if(c==='Ingredients') return recipeInputs(r).map(([name,q,u])=>`${f(q,2)} ${u} ${recipeLink(name)}`).join('<br>')||'—';
    if(c==='Performance') return esc([r.fixedLaser?`${r.fixedLaser.name}: ${r.fixedLaser.rate} m³/s`:null,r.mining_rate_m3_s!==undefined?`${f(r.mining_rate_m3_s,3)} m³/s`:null,r.seconds_per_distance!==undefined?`${r.seconds_per_distance} s/distance`:null,r.depth?`${r.depth} m³/slot`:null,r.cartridge||null].filter(Boolean).join(' · ')||'—');
    const v=recipeValue(r,c); if(v===null)return '—'; if(c==='Crafting time')return time(v);if(c==='Tier')return 'T'+v;if(c==='Fee')return f(v)+'c';if(c==='Skill')return esc((r.requiredSkill||'')+' '+v);return esc(typeof v==='number'?f(v,2):v);
}
function recipeDetail(r) {
    return `<p>${esc(r.description||'')}</p>${recipeRestrictions(r)}${r.page==='Mining Lasers'?`<p>Mining level required: ${Math.max(0,(recipeTier(r)-1)*10)}</p>`:''}${r.page==='Ships'&&r.model==='Swarmkeeper I'?'<p>Requires a full Veyran station.</p>':r.page==='Ships'&&r.model==='Pioneer I'?'<p>Requires a Directorate station.</p>':''}${r.page==='Ships'?`<p>Cargo per slot: ${f(r.depth??r.slot_depth_m3??0)} m³. ${esc(r.fixedLaser?`Built-in ${r.fixedLaser.name}: ${r.fixedLaser.rate} m³/s`:'')}</p>`:''}<h3>Direct ingredients</h3>${recipeCell(r,'Ingredients')}<p>Base time: ${time(r.base_seconds)} · Adjusted: ${recipeCell(r,'Crafting time')}</p><p>Base fee: ${Number.isFinite(r.base_fee_c)?f(r.base_fee_c)+'c':'Not specified'} · Adjusted: ${recipeCell(r,'Fee')}</p>${r.page==='Blueprints'?`<p>Method: ${esc(r.method)} · NPC price: ${r.npcPrice?f(r.npcPrice)+'c':'Not listed'}</p>`:''}${r.upgrade?`<p>Research: ${esc(r.upgrade.source)} · ${r.upgrade.count} × ${recipeLink(r.upgrade.item)} · ${f(r.upgrade.fee)}c</p>`:''}${r.kind?cartButton(r.kind,r.name):''}`;
}
function recipeBrowser() {
    if(!recipePages.includes(active))return '';
    const p=recipePrefs[active]||(recipePrefs[active]={view:'Table',tier:'All',sort:'Name',direction:'asc',faction:'All',cols:['Tier','Ingredients','Crafting time','Fee','XP']});
    const all=catalogue(); let rows=active==='Equipment Upgrades'?all.filter(r=>r.inputs_items&&Object.keys(r.inputs_items).some(k=>all.some(x=>x.kind==='fabricated'||x.kind==='laser'?x.name===k:false))):all.filter(r=>r.page===active);
    const tabs=active==='Ships'?['Ships','Drones','Deployables']:active==='Blueprints'?['T1','T2','T3','T4','Deployables']:active==='Equipment Upgrades'?['Mining Lasers','Engines','Drone Bays']:[];
    if(tabs.length&&!tabs.includes(p.tab))p.tab=tabs[0];
    if(active==='Ships')rows=shipRows(rows.filter(r=>r.category===p.tab),p);
    if(active==='Blueprints')rows=rows.filter(r=>{const m=D.ships.find(s=>s.name===r.model);return p.tab==='Deployables'?m?.category==='Deployables':m?.category!=='Deployables'&&'T'+recipeTier(r)===p.tab;});
    if(active==='Equipment Upgrades')rows=rows.filter(r=>r.page===p.tab);
    const tabBar=tabs.length?`<div class="recipe-tabs">${tabs.map(t=>`<button class="action ${p.tab===t?'chosen':''}" data-recipe-tab="${t}" aria-pressed="${p.tab===t}">${t}</button>`).join('')}</div>`:'';
    const factions=['Veyran','Directorate'];const q=$('search').value.toLowerCase();
    rows=rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q)&&(p.tier==='All'||String(recipeTier(r))===p.tier)&&(p.faction==='All'||(!r.faction||(r.faction==='Veyra'?'Veyran':r.faction)===p.faction)));
    rows.sort((a,b)=>{const x=recipeValue(a,p.sort),y=recipeValue(b,p.sort);if(x==null)return y==null?0:1;if(y==null)return -1;return (typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y)))*(p.direction==='desc'?-1:1);});
    const select=(key,label,values)=>`<label>${label}<select data-recipe-pref="${key}">${values.map(v=>`<option value="${esc(v)}" ${p[key]===v?'selected':''}>${esc(v==='asc'?'Ascending':v==='desc'?'Descending':v)}</option>`).join('')}</select></label>`;
    const controls=`<div class="fields">${select('view','View',['Table','Expandable','Cards'])}${select('tier','Tier',['All','1','2','3','4'])}${select('faction','Faction',['All',...factions])}${select('sort','Sort',['Name',...recipeColumns.filter(c=>c!=='Ingredients')])}${select('direction','Direction',['asc','desc'])}</div><details id="visible-columns" ${p.columnsOpen?'open':''}><summary>Visible columns</summary><div class="column-options">${recipeColumns.map(c=>`<label><span><input type="checkbox" data-recipe-column="${esc(c)}" ${p.cols.includes(c)?'checked':''}> ${esc(c)}</span></label>`).join('')}</div></details><p class="small muted">${rows.length} results · XP / fee excludes ingredients. Fabrication XP uses base time. Missing values are not estimated.</p>`;
    const tableView=p.view==='Table'&&active!=='Blueprints'&&active!=='Equipment Upgrades';
    const body=tableView?`<div class="scroll"><table class="${active==='Ships'?'ship-recipe-table':''}"><thead><tr><th>Recipe</th>${p.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><td><details data-recipe-key="${esc(r.name)}"><summary>${esc(r.name)}</summary>${recipeDetail(r)}</details>${shipSpecialization(r)}</td>${p.cols.map(c=>`<td>${recipeCell(r,c)}</td>`).join('')}</tr>${r.variantOptions?.length?`<tr class="specialty-row" data-specialty-row="${esc(r.baseModel)}" ${chosenVariant(r)?'':'hidden'}><td colspan="${p.cols.length+1}">${variantContent(r,p)}</td></tr>`:''}`).join('')}</tbody></table></div>`:`${expandControls()}<div class="${p.view==='Cards'?'recipe-cards':''}">${rows.map(r=>{const b=p.cols.map(c=>`<p><b>${esc(c)}:</b> ${recipeCell(r,c)}</p>`).join('')+recipeDetail(r);const controls=shipSpecialization(r)+(r.variantOptions?.length?`<div class="specialty-row" data-specialty-row="${esc(r.baseModel)}" ${chosenVariant(r)?'':'hidden'}>${variantContent(r,p)}</div>`:'');return p.view==='Cards'?`<article class="recipe-card"><h3>${esc(r.name)}</h3>${b}${controls}</article>`:`<div class="recipe-group">${itemDetails(esc(r.name),b)}${controls}</div>`;}).join('')}</div>`;
    return panel(active,tabBar+controls+(active==='Equipment Upgrades'?'<p>Recipes containing fabricated equipment as inputs; not all are tier upgrades.</p>':'')+body);
}
function bindRecipeBrowser(){bindSpecializations();const columns=$('visible-columns');if(columns)columns.ontoggle=()=>{recipePrefs[active].columnsOpen=columns.open;save();};document.querySelectorAll('[data-recipe-tab]').forEach(e=>e.onclick=()=>{recipePrefs[active].tab=e.dataset.recipeTab;save();render();});document.querySelectorAll('[data-recipe-pref]').forEach(e=>e.onchange=()=>{recipePrefs[active][e.dataset.recipePref]=e.value;save();render();});document.querySelectorAll('[data-recipe-column]').forEach(e=>e.onchange=()=>{const p=recipePrefs[active];p.columnsOpen=columns.open;p.cols=e.checked?[...p.cols,e.dataset.recipeColumn]:p.cols.filter(c=>c!==e.dataset.recipeColumn);save();render();});document.querySelectorAll('[data-ingredient]').forEach(e=>e.onclick=event=>{event.preventDefault();active=e.dataset.targetPage;$('search').value=e.dataset.ingredient;draw();});}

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
        const select=target.querySelector('[data-specialty-choice]');
        if(select)select.onchange=()=>change(model,select.value);
    }
    document.querySelectorAll('[data-specialize]').forEach(e=>e.onchange=()=>change(e.dataset.specialize,e.checked?catalogue().find(r=>r.page==='Ships'&&r.model===e.dataset.specialize&&r.specialization)?.name:null));
    document.querySelectorAll('[data-specialty-choice]').forEach(e=>e.onchange=()=>change(e.dataset.specialtyChoice,e.value));
}
function bindIngredientLinks(root){root.querySelectorAll('[data-ingredient]').forEach(e=>e.onclick=event=>{event.preventDefault();active=e.dataset.targetPage;$('search').value=e.dataset.ingredient;draw();});}
