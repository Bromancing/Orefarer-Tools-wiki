function craftXPPage() {
    const recipes=D.fabrication_recipes.filter(r=>Number.isFinite(r.base_seconds)).sort(sortName);
    return panel('Fabricator XP planner', `<p>Uses the developer-supplied skill thresholds and base fabrication time (1 XP per 120 seconds). Talent bonuses shorten work time without reducing XP.</p><div class="fields"><label>Current level<input id="craftLevel" type="number" min="1" max="100" value="${stored('craftLevel',skillProgress('Fabricator').level)}"></label><label>XP into level<input id="craftProgress" type="number" min="0" value="${stored('craftProgress',skillProgress('Fabricator').earned)}"></label><label>Target level<input id="craftTarget" type="number" min="1" max="100" value="${stored('craftTarget',40)}"></label><label>Recipe<select id="craftRecipe">${recipes.map(r=>`<option ${selected('craftRecipe',r.name)}>${esc(r.name)}</option>`).join('')}</select></label><label>Available lanes<input id="craftLanes" type="number" min="1" value="${stored('craftLanes',6)}"></label><label>Fabricator talent rank<input id="craftRank" type="number" min="0" value="${rank('Fabricator')}"></label></div><div id="craftXPResult" class="xp-results"></div><button class="action" id="craftReset">Reset XP planner</button>${xpOptimizerUI()}`);
}
function bindCraftXP() {
    const ids=['craftLevel','craftProgress','craftTarget','craftRecipe','craftLanes','craftRank'];
    function update() {
        const level=Math.min(100,Math.max(1,Math.floor(read('craftLevel')))), target=Math.min(100,Math.max(1,Math.floor(read('craftTarget'))));
        const progress=read('craftProgress'), r=D.fabrication_recipes.find(r=>r.name===$('craftRecipe').value);
        const xp=r.base_seconds/120, current=xpThresholds[level]+progress, remaining=Math.max(0,xpThresholds[target]-current), count=Math.ceil(remaining/xp), lanes=Math.max(1,Math.floor(read('craftLanes')));
        if(progress>=xpThresholds[level+1]-xpThresholds[level]){$('craftXPResult').textContent='XP into level must be below the next level requirement.';return;}
        const metrics=[['Current total XP',f(current,0)],['Target total XP',f(xpThresholds[target],0)],['XP remaining',f(remaining,0)],['XP per item',f(xp)],['Items required',f(count,0)],['XP earned',f(count*xp)],['Fabrication fee only',f(count*fee(r.base_fee_c))+'c'],['Completion time',time(Math.ceil(count/lanes)*duration(r.base_seconds,'Fabricator'))]];
        $('craftXPResult').innerHTML=metrics.map(([k,v])=>`<div><span>${k}</span><strong>${v}</strong></div>`).join('')+'<p class="small muted">Assumes all ingredients ready, identical jobs, no queue delays, and fractional XP retained. Fees exclude ingredients.</p>';
    }
    ids.forEach(id=>$(id).addEventListener('input',()=>{if(id==='craftRank')window.profile.talents.Fabricator=read(id);saved.calcs[id]=$(id).value;save();update();updateXPRecommendations();}));
    $('xpFaction').value=saved.calcs.xpFaction||'Directorate';$('xpFaction').onchange=()=>{saved.calcs.xpFaction=$('xpFaction').value;save();updateXPRecommendations();};document.querySelectorAll('[data-xp-price],[data-xp-stock]').forEach(e=>e.oninput=()=>{saved.calcs[(e.dataset.xpPrice!==undefined?'xpPrice:':'xpStock:')+(e.dataset.xpPrice??e.dataset.xpStock)]=e.value;save();updateXPRecommendations();});
    $('craftReset').onclick=()=>{ids.forEach(id=>delete saved.calcs[id]);save();render();};update();updateXPRecommendations();
}

// Expand fabrication inputs to refined materials. Unknown dependencies are excluded.
function xpMaterialNeeds(recipe) {
    const materials={}; let valid=true;
    function visit(r,count,path){
        if(!r||path.includes(r.name)){valid=false;return;}
        for(const [name,q] of Object.entries(r.inputs_m3||{}))materials[name]=(materials[name]||0)+q*count;
        for(const [name,q] of Object.entries(r.inputs_items||{}))visit([...D.printing,...D.fabrication_recipes].find(x=>x.name.toLowerCase()===name.toLowerCase()),q*count,[...path,r.name]);
    }
    visit(recipe,1,[]);return valid?materials:null;
}
function xpOptimizerUI(){
    const names=[...new Set(D.printing.flatMap(r=>Object.keys(r.inputs_m3||{})))].sort();
    return `<h3>Resource-efficient fabrication</h3><p>Rank by refined material cost per XP. Enter your own prices (c/m³); defaults of 1 compare material volume, not market value. Inventory is refined stock, with no purchases assumed for the inventory recommendation.</p><div class="scroll"><table><thead><tr><th>Material</th><th>Price (c/m³)</th><th>Available m³</th></tr></thead><tbody>${names.map(name=>`<tr><td>${esc(name)}</td><td><input type="number" min="0" step="any" data-xp-price="${esc(name)}" value="${stored('xpPrice:'+name,1)}"></td><td><input type="number" min="0" step="any" data-xp-stock="${esc(name)}" value="${stored('xpStock:'+name,0)}"></td></tr>`).join('')}</tbody></table></div><label>Available faction <select id="xpFaction"><option value="Directorate">Directorate</option><option value="Veyra">Veyran</option><option value="All">Both</option></select></label><div id="xpRecommendations"></div>`;
}
function updateXPRecommendations(){
    const output=$('xpRecommendations');if(!output)return;
    const prices={},stock={};document.querySelectorAll('[data-xp-price]').forEach(e=>prices[e.dataset.xpPrice]=n(e.value));document.querySelectorAll('[data-xp-stock]').forEach(e=>stock[e.dataset.xpStock]=n(e.value));
    const level=Math.max(1,Math.min(100,Math.floor(read('craftLevel'))));const faction=$('xpFaction').value;
    const rows=D.fabrication_recipes.filter(r=>r.base_seconds>0&&(!r.requiredLevel||r.requiredLevel<=level)&&(!r.faction||faction==='All'||r.faction===faction)).flatMap(r=>{
        const m=xpMaterialNeeds(r);if(!m||!Object.keys(m).length)return [];
        const xp=r.base_seconds/120,cost=Object.entries(m).reduce((s,[k,v])=>s+v*(prices[k]??1),0),count=Math.floor(Math.min(...Object.entries(m).map(([k,v])=>(stock[k]||0)/v)));
        return [{name:r.name,xp,cost,count,ratio:cost/xp}];
    });
    const cheap=rows.slice().sort((a,b)=>a.ratio-b.ratio).slice(0,8), affordable=rows.filter(r=>r.count>0).sort((a,b)=>b.count*b.xp-a.count*a.xp).slice(0,8);
    output.innerHTML='<h3>Lowest material cost per XP</h3>'+table(['Recipe','XP/item','Material cost/item','Cost/XP'],cheap.map(r=>[r.name,f(r.xp),f(r.cost)+'c',r.ratio.toFixed(3)]))+'<h3>Best single-recipe use of your inventory</h3>'+(affordable.length?table(['Recipe','Craftable quantity','XP'],affordable.map(r=>[r.name,r.count,f(r.count*r.xp)])):'<p>No complete recipes fit the entered inventory.</p>')+'<p class="small muted">Excludes processing fees, intermediate fabrication XP, existing components and mixed-recipe optimization. Uses proportional refined inputs; checks recorded fabrication level and faction only. Unknown dependencies are excluded.</p>';
}

