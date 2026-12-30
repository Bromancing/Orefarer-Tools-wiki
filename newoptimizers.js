/* Mixed fleets and talent planning share current mechanics with Calculators. */
function fleetRows() {
    if(!Array.isArray(saved.calcs.fleet))saved.calcs.fleet=[{name:D.drone_specs[0].name,qty:2}];
    return saved.calcs.fleet;
}
function fleetUI() {return '<h3>Hauling fleet</h3><div id="fleetRows"></div><button type="button" class="action" id="fleetAdd">Add drone type</button>';}
function bindFleet() {
    if(!$('fleetRows'))return;
    function drawFleet(){
        $('fleetRows').innerHTML=fleetRows().map((r,i)=>`<div class="fleet-row"><label>Drone<select data-fleet-name="${i}">${D.drone_specs.map(x=>`<option ${x.name===r.name?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label><label>Count<input type="number" min="0" max="100" step="1" data-fleet-qty="${i}" value="${Math.floor(n(r.qty))}"></label><button type="button" class="action" data-fleet-remove="${i}" aria-label="Remove drone group">Remove</button></div>`).join('');
        document.querySelectorAll('[data-fleet-name]').forEach(el=>el.onchange=()=>{fleetRows()[Number(el.dataset.fleetName)].name=el.value;save();calculate();invalidateOptimization();});
        document.querySelectorAll('[data-fleet-qty]').forEach(el=>el.oninput=()=>{fleetRows()[Number(el.dataset.fleetQty)].qty=Math.min(100,Math.floor(n(el.value)));save();calculate();invalidateOptimization();});
        document.querySelectorAll('[data-fleet-remove]').forEach(el=>el.onclick=()=>{fleetRows().splice(Number(el.dataset.fleetRemove),1);save();drawFleet();calculate();invalidateOptimization();});
    }
    $('fleetAdd').onclick=()=>{if(fleetRows().length>=10)return;fleetRows().push({name:D.drone_specs[0].name,qty:1});save();drawFleet();calculate();invalidateOptimization();};drawFleet();
}
function fleetModel(rows,rate,distance,R=rank,cargo=Infinity){return M.fleet(rows,D.drone_specs,rate,distance,R,cargo);}
function miningSetup(R=rank) {
    const hull=D.ships.find(x=>x.name===$('miningHull')?.value),laser=D.mining_lasers.find(x=>x.name===$('laser')?.value);
    if(!hull||!laser)return {error:'Choose a mining ship and laser.'};
    const ore=$('minedore').value,quality=read('miningPurity'),tools=read('miningTools')||1;
    const purifierTier=read('purifierTier'),expansions=read('miningExpansions');
    if(quality<=0||quality>100)return {error:'Enter ore purity above 0% and no greater than 100%.'};
    if(!Number.isInteger(tools)||tools<1||tools>2)return {error:'Choose one or two active mining tools.'};
    if(laser.tier>hull.tier||purifierTier>hull.tier)return {error:'Laser and Ore Purifier tiers cannot exceed the hull tier.'};
    if(!Number.isInteger(expansions)||expansions+(purifierTier?1:0)+(tools>1?1:0)>hull.utility_slots)return {error:'Cargo Expansions, the purifier and the extra active tool exceed this hull\'s utility slots.'};
    const miner=ore.startsWith('Unrefined ')?'Veyran Alloy Miner':ore==='Ice'?'':ore+' Miner';
    const baseRate=laser.mining_rate_m3_s*(1+.02*(miner?R(miner):0))*($('miningSpecialized').value==='yes'?1.25:1)/tools;
    const purification=M.purifier(quality,purifierTier===3?15:purifierTier===4?20:0);
    const tuning=Math.floor(read('laserTuning')),remaining=Math.min(tuning*10000,read('laserTuneRemaining'));
    const rawRate=baseRate*(remaining>0?1+M.tuningBonuses[tuning]:1);
    const cargoRate=rawRate*purification.retained;
    const fleet=fleetModel(fleetRows(),cargoRate,read('droneDistance'),R,read('shipcargo'));
    const warnings=[],count=fleetRows().reduce((s,r)=>s+Math.floor(n(r.qty)),0),bay=D.fabrication_recipes.find(x=>x.name===$('miningBay').value);
    if(count>Math.min(droneLimit(),read('bayCapacity')))warnings.push('Requested fleet exceeds the Drone Operator control limit or fitted bay capacity. Figures model the requested fleet, not an unlocked loadout.');
    if(fleet.ds.some(x=>x.tier>(bay?.tier||0)))warnings.push('A selected drone is above the fitted bay tier or the hull has no drone mount.');
    if(skill('Miner')<laser.mining_level_required)warnings.push(`Mining level ${laser.mining_level_required} is required for this laser.`);
    if(skill('Captain')<Math.max(1,(hull.tier-1)*10))warnings.push('Captain level is below this hull\'s requirement.');
    if(fleet.ds.some(x=>skill('Drone Operator')<Math.max(1,(x.tier-1)*10)))warnings.push('Drone Operator skill is below a selected drone\'s tier requirement.');
    if(fleet.ds.some(x=>!x.canLoad))warnings.push('Drones whose full load exceeds usable ship cargo are excluded from hauling.');
    if(fleet.ds.some(x=>x.range<read('droneDistance')))warnings.push('Drones unable to cover this round trip on a full tank are excluded.');
    if(tools>1)warnings.push('This is the selected ore stream only. Random dust or the other tool\'s cargo is not included.');
    return {hull,laser,miner,baseRate,rawRate,cargoRate,purification,tuning,remaining,fleet,warnings,count};
}
function calculateFleet(){
    const x=miningSetup();if(x.error){$('droneout').innerHTML=warnInfo(esc(x.error));$('dronedetails').innerHTML='';return;}
    const hours=read('miningHours');if(hours<=0||hours>168){$('droneout').innerHTML=warnInfo('Choose a forecast above 0 and up to 168 hours.');$('dronedetails').innerHTML='';return;}
    const sim=M.simulateMining({seconds:hours*3600,cargo:read('shipcargo'),initialCargo:read('initialCargo'),baseRate:x.baseRate,retained:x.purification.retained,
        tuning:x.tuning,remaining:x.remaining,fleet:x.fleet,distance:read('droneDistance')});
    if(sim.error){$('droneout').innerHTML=warnInfo(esc(sim.error));$('dronedetails').innerHTML='';return;}
    const after=fleetModel(fleetRows(),x.baseRate*x.purification.retained,read('droneDistance'),rank,read('shipcargo'));
    $('droneout').innerHTML=`<strong>Maximum sustainable distance: ${f(x.fleet.max,3)}</strong> while the current tuning lasts${x.remaining>0?` &middot; ${f(after.max,3)} after tuning expires`:''}<br>First cargo-full pause: <strong>${sim.firstFull===null?`none within ${f(hours)} hours`:time(sim.firstFull)}</strong>${x.warnings.map(w=>warnInfo(esc(w))).join('')}`;
    $('dronedetails').innerHTML=table(['Rate','Current value'],[
        ['Ore extraction',`${f(x.rawRate*3600)} m3/hour`],['Cargo inflow after purification',`${f(x.cargoRate*3600)} m3/hour`],
        ['Effective ore quality',`${f(x.purification.quality*100,2)}%`],['Waste/storage removed',`${f(x.purification.savedFraction*100)}%`],
        ['Hauling capacity',Number.isFinite(x.fleet.haul)?`${f(x.fleet.haul*3600)} m3/hour`:'Immediate unloading at zero distance'],
        ['Refined yield before transport limits',`${f(x.rawRate*read('miningPurity')/100*3600)} m3/hour`]])+
        table(['Drone','Count','Load m3','Round trip','Fuel/trip m3','Max range'],x.fleet.ds.map(d=>[d.name,d.qty,f(d.cap),time(2*read('droneDistance')*d.spd),f(2*read('droneDistance')*d.fuel,3),f(d.range,3)]))+
        `<h3>${f(hours)}-hour forecast</h3>`+table(['Measure','Estimated amount'],[
        ['Ore extracted',f(sim.mined)+' m3'],['Cargo loaded into drones',f(sim.loaded)+' m3'],['Ore delivered to station',f(sim.delivered)+' m3'],
        ['Ore left on ship',f(sim.cargo)+' m3'],['Fuel committed to launched round trips',f(sim.fuel,3)+' m3'],['Mining paused for full cargo',time(sim.paused)],['Laser tuning remaining',f(sim.remaining)+' m3']])+`<p class="small muted">Fuel covers both legs of every trip launched during the forecast, even when the return ends later. Refined yield may vary slightly with in-game quality and volume rounding.${sim.complete?'':' Simulation event limit reached; this is a partial forecast.'}</p>`;
}
const optNames=()=>D.talent_definitions.map(x=>x[0]);
function invalidateOptimization(){if($('opResult'))$('opResult').textContent='Inputs changed. Select Optimize to refresh the recommendation.';}
function newOptimizerPage(){
    const travel=active==='Talent Optimizer',mining=active==='Mining & Drone Optimizer',prod=active==='Production Efficiency',planner=active==='Talent Allocation Planner';
    const goals=travel?['Travel speed']:mining?['Mining throughput','Sustainable distance','Drone throughput']:prod?['Production time','Processing fees']:['Mining throughput','Sustainable distance','Production time','Processing fees','Travel speed','Storage capacity','Drone throughput'];
    const talents=optNames().filter(t=>planner||travel&&['Piloting','Heavy Hauler'].includes(t)||prod&&['Refiner','Printer','Fabricator','Shipwright','Blueprint Engineer','Industrialist'].includes(t)||mining&&(t.includes('Miner')||t.startsWith('Drone ')));
    return panel(travel?'Travel Optimizer':active,`<p>Uses the same inputs as the calculators. Recommendations do not spend points or change your saved ranks.</p><div class="fields"><label>Additional talent points<input id="opBudget" type="number" min="0" max="500" step="1" value="${stored('opBudget',20)}"></label><label>Objective<select id="opGoal">${goals.map(x=>`<option ${selected('opGoal:'+active,x)}>${esc(x)}</option>`).join('')}</select></label></div>
    <details><summary>Current talent ranks</summary><div class="fields">${talents.map(t=>`<label>${esc(t)}<input type="number" min="0" step="1" data-opt-rank="${esc(t)}" value="${rank(t)}"></label>`).join('')}</div></details><h3>Minimum talent ranks</h3><div id="opLimits"></div><button class="action" id="opAdd">Add minimum</button> <button class="action" id="opRun">Optimize</button><div class="result" id="opResult" aria-live="polite"></div><p class="small muted">Search considers up to 100,000 allocations within 500 points. A result is labeled limited if the cap is reached. Mining objectives use the current tuning rate, not whole-session output. Production time is total lane-adjusted work, not a dependency schedule.</p>`)+
    (mining||planner?miningPanel():'')+(travel||planner?travelPanel():'')+(prod||planner?panel('Production workload',`<button class="action" id="opImport">Import remaining shopping list</button><div class="fields">${['Refiner','Printer','Fabricator','Shipwright','Blueprint Engineer'].map(t=>`<label>${t} base work hours<input id="op${t.replaceAll(' ','')}" data-stage="${t}" type="number" min="0" value="${stored('op'+t.replaceAll(' ',''),10)}"></label><label>${t} lanes<input id="lanes${t.replaceAll(' ','')}" type="number" min="1" step="1" value="${stored('lanes'+t.replaceAll(' ',''),1)}"></label>`).join('')}<label>Base service fees (credits)<input id="opFees" type="number" min="0" value="${stored('opFees',10000)}"></label></div>`):'');
}
function travelMetric(R){const r=M.travel(travelInputs(R));return r.error?NaN:-r.totalSeconds;}
function bindNewOptimizer(){
    if(!$('opRun'))return;if($('laser')||$('travelHull'))bindCalcs();
    document.querySelectorAll('[data-opt-rank]').forEach(el=>el.onchange=()=>{window.profile.talents[el.dataset.optRank]=Math.floor(n(el.value));save();calculate();invalidateOptimization();});
    document.querySelectorAll('input[id^=op],input[id^=lanes],#opGoal').forEach(el=>el.oninput=()=>{saved.calcs[el.id==='opGoal'?'opGoal:'+active:el.id]=el.value;save();invalidateOptimization();});
    $('opAdd').onclick=()=>{const row=document.createElement('div');row.className='fields op-limit';row.innerHTML=`<select aria-label="Minimum talent">${optNames().map(t=>`<option>${esc(t)}</option>`).join('')}</select><input type="number" min="0" step="1" value="1" aria-label="Minimum rank"><button class="action">Remove</button>`;row.querySelector('button').onclick=()=>{row.remove();invalidateOptimization();};row.onchange=invalidateOptimization;$('opLimits').append(row);};
    if($('opImport'))$('opImport').onclick=()=>{
        const gross=planCart(Object.values(saved.cart||{})),inv={...saved.calcs.cartInventory};for(const k of Object.keys(gross.totals))if(saved.calcs.cartChecked?.[k])inv[k]=gross.totals[k];
        const p=planCart(Object.values(saved.cart||{}),inv);for(const [t,k] of [['Refiner','refining'],['Printer','printing'],['Fabricator','fabrication'],['Shipwright','shipbuilding'],['Blueprint Engineer','blueprints']]){$('op'+t.replaceAll(' ','')).value=(p.stages[k]||0)*(1+.02*rank(t))/3600;saved.calcs['op'+t.replaceAll(' ','')]=$('op'+t.replaceAll(' ','')).value;}
        $('opFees').value=((p.costs.refining||0)+(p.costs.printing||0)+(p.costs.fabrication||0))/industrial();saved.calcs.opFees=$('opFees').value;save();invalidateOptimization();
    };
    $('opRun').onclick=optimizeTalents;
}
function optimizeTalents(){
    const output=$('opResult'),goal=$('opGoal').value,base=Object.fromEntries(optNames().map(t=>[t,rank(t)])),r={...base},budget=Math.floor(read('opBudget'));
    if(budget>500){output.textContent='Choose a budget of 0 to 500 points.';return;}
    const minimums={};for(const el of $('opLimits').children){const name=el.querySelector('select').value,value=Math.floor(n(el.querySelector('input').value));minimums[name]=Math.max(minimums[name]||0,value);}
    let left=budget;for(const [t,value] of Object.entries(minimums)){const target=Math.max(value,r[t]);left-=rankCost(target)-rankCost(r[t]);r[t]=target;}
    if(left<0){output.textContent='Minimum ranks exceed the available budget.';return;}
    const mining=['Mining throughput','Sustainable distance','Drone throughput'].includes(goal),setup=mining?miningSetup():null;
    if(setup?.error){output.textContent=setup.error;return;}
    const stages=['Refiner','Printer','Fabricator','Shipwright','Blueprint Engineer'];
    const candidates=goal==='Production time'?stages:goal==='Processing fees'?['Industrialist']:goal==='Travel speed'?['Piloting','Heavy Hauler']:goal==='Storage capacity'?['Tetris Master']:[setup.miner,'Drone Operator','Drone Logistics','Drone Fuel Efficiency'].filter(Boolean);
    function metric(a){
        const R=t=>a[t]||0;
        if(goal==='Production time')return -stages.reduce((sum,t)=>sum+read('op'+t.replaceAll(' ',''))/Math.max(1,read('lanes'+t.replaceAll(' ','')))/(1+.02*R(t)),0);
        if(goal==='Processing fees')return -read('opFees')*.98**R('Industrialist');
        if(goal==='Travel speed')return travelMetric(R);
        if(goal==='Storage capacity')return 200*(1+.05*R('Tetris Master'));
        const x=miningSetup(R);if(x.error)return NaN;
        return goal==='Sustainable distance'?x.fleet.max:goal==='Drone throughput'?Math.min(x.fleet.haul,1e12)*3600:x.fleet.output*x.purification.quality*3600;
    }
    const start={...r},available=left;let bestScore=metric(r),bestSpent=0,bestRanks={...r},evaluated=0,limited=false;
    if(!Number.isFinite(bestScore)){output.textContent='The current calculator inputs are invalid for this objective.';return;}
    function search(i,remaining){
        if(evaluated>=100000){limited=true;return;}
        if(i===candidates.length){evaluated++;const score=metric(r),spent=available-remaining;if(score>bestScore+1e-10||Math.abs(score-bestScore)<=1e-10&&spent<bestSpent){bestScore=score;bestSpent=spent;bestRanks={...r};}return;}
        const t=candidates[i],initial=start[t]||0;
        for(let k=0;;k++){const cost=rankCost(initial+k)-rankCost(initial);if(cost>remaining||limited)break;r[t]=initial+k;search(i+1,remaining-cost);}r[t]=initial;
    }
    search(0,left);left-=bestSpent;const original=metric(base),units={'Production time':'lane-adjusted hours','Processing fees':'credits','Travel speed':'seconds','Storage capacity':'m3 per ordinary station slot','Mining throughput':'refined m3/hour','Drone throughput':'cargo m3/hour','Sustainable distance':'distance'}[goal];
    output.innerHTML=`<p>${limited?'Best found (search limit reached)':'Best allocation across all evaluated feasible ranks'} &middot; spent ${budget-left}/${budget} points</p>`+table(['Talent','Current','Recommended'],Object.keys(bestRanks).filter(t=>bestRanks[t]!==base[t]).map(t=>[t,base[t],bestRanks[t]]))+
        `<p>${f(Math.abs(original),3)} to ${f(Math.abs(bestScore),3)} ${units}. ${evaluated.toLocaleString()} allocations evaluated.</p>${limited?'<p class="warn-label">A global optimum is not guaranteed. Reduce the point budget to complete the search.</p>':''}${mining?'<p class="small muted">Fleet capacity, unlock and range warnings from the mining calculator still apply. Recommendations use steady-state rates while current tuning is active.</p>':''}`;
}
