/* Orefarer Wiki v13 — calculators.js */

function laserOptions() { let ores = [...new Set(D.mining_lasers.map(x => x.ore))].sort((a, b) => oreOrder(a) - oreOrder(b)); return ores.map(ore => { let arr = D.mining_lasers.filter(x => x.ore === ore).sort((a, b) => a.tier - b.tier || ({ Standard: 0, fuel: 1, nuclear: 2 }[a.variant] - { Standard: 0, fuel: 1, nuclear: 2 }[b.variant])); return `<optgroup label="${esc(ore)}">${arr.map(x => `<option value="${esc(x.name)}"${selected('laser', x.name)}>${esc(x.name)}</option>`).join('')}</optgroup>`; }).join(''); }

function calcUI() { let recipes = D.printing.slice().sort(sortName), drones = D.drone_specs.slice().sort(sortName); let field = (id, label, value) => `<label>${label}<input id="${id}" type="number" value="${stored(id, value)}" ${['x1', 'y1', 'x2', 'y2'].includes(id) ? '' : 'min="0"'}></label>`; let choose = (id, arr) => `<select id="${id}">${arr.map(x => `<option value="${esc(x.name)}"${selected(id, x.name)}>${esc(x.name)}</option>`).join('')}</select>`; return panel('Ore refining cost', `<div class="fields">${field('ore', 'Ore quantity m³', 100)}${field('quality', 'Quality %', 15)}${field('oreprice', 'Ore price c/m³', 3.98)}</div>${resetButton('ore')}<div id="oreout" class="result"></div>`) + panel('Printing and market', `<div class="fields"><label>Printed item${choose('recipe', recipes)}</label>${field('materialcost', 'Average refined material cost c/m³', 30)}${field('listing', 'Market listing price (c) for profit', 500)}</div>${resetButton('printing')}<div id="printout" class="result"></div>${info('Average material cost is an approximation; all refined inputs currently use the same price.')}`) + panel('Travel', `<div class="fields">${field('x1', 'Start X', 0)}${field('y1', 'Start Y', 0)}${field('x2', 'End X', 3)}${field('y2', 'End Y', 4)}${field('travelDistance', 'Distance (or enter coordinates)', 5)}<label>Piloted ship${choose('travelHull', D.ships.filter(ship => !ship.remote_only))}</label><label>Engine<select id="travelengine"></select></label>${field('travelFuel', 'Loaded matching cartridge charge (100% per full cartridge)', 100)}${field('expansions', 'Fitted Cargo Expansions', 0)}${field('tanks', 'Fitted Auxiliary Fuel Tanks', 0)}</div>${resetButton('travel')}<div id="travelout" class="result"></div>${info('Travel uses straight-line distance. Fuel consumption and engine speed use the fitted hull and the charge available at departure.')}`) + panel('Infinite mining / sustainable drone hauling', `<p>Maximum ship-to-station distance where drone hauling matches mining output.</p>${info('A steady-state model: drones fly round trips and refuel at the ship or station. Fuel availability, turnaround timing and cargo buffering may affect actual results. Before launch the tank must cover the full round trip.')}<div id="laserresource" class="mining-resource-title"></div><div class="fields"><label>Mining laser<select id="laser">${laserOptions()}</select></label><label>Resource being mined<select id="minedore"></select></label><label>Drone model${choose('drone', drones)}</label>${field('dronen', 'Active drones', 2)}${field('shipcargo', 'Ship cargo capacity m³', 120)}${field('droneDistance', 'Distance from station', 5)}<label>Ship tier<select id="droneTier"><option value="1"${selected('droneTier', '1')}>T1</option><option value="2"${selected('droneTier', '2')}>T2</option><option value="3"${selected('droneTier', '3')}>T3</option><option value="4"${selected('droneTier', '4')}>T4</option></select></label></div>${resetButton('drone')}<div id="droneout" class="result"></div><div id="dronedetails" class="subresult"></div>${info('Drone Operator talent changes drone speed, while its skill level changes the control limit. Drones refuel as needed at either endpoint. The estimate uses one removable laser and assumes a compatible fitted drone bay.')}`); }

function syncMinedOre() { let laser = D.mining_lasers.find(x => x.name === $('laser')?.value); let ore = $('minedore'); if (!laser || !ore)
    return; let current = ore.value || saved.calcs.minedore; let allowed = laser.targets; ore.innerHTML = allowed.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join(''); ore.value = allowed.includes(current) ? current : laser.ore; saved.calcs.minedore = ore.value; let display = $('laserresource'); if (display)
    display.textContent = 'Resource being mined: ' + ore.value; }

function syncTravelEngine() {
    const hull = D.ships.find(ship => ship.name === $('travelHull').value);
    const engines = D.engines.filter(engine => engine.tier <= hull.tier);
    const select = $('travelengine');
    select.innerHTML = hull.integrated_drive ? '<option>Integrated drive</option>' :
        engines.map(engine => `<option>${esc(engine.name)}</option>`).join('');
    if (!hull.integrated_drive && engines.some(engine => engine.name === saved.calcs.travelengine))
        select.value = saved.calcs.travelengine;
    select.disabled = Boolean(hull.integrated_drive);
}

function bindCalcs() {
    if (!saved.calcs.travelHull) {
        const tier = Math.min(3, Math.max(1, Number(saved.calcs.travelTier) || 1));
        $('travelHull').value = saved.calcs.travelengine && saved.calcs.travelengine !== 'Wayfarer'
            ? ['Delver I', 'Delver II', 'Delver III'][tier - 1] : 'Wayfarer';
    }
    syncTravelEngine();
    syncMinedOre();
    const coordIds = ['x1', 'y1', 'x2', 'y2'];
    const updateDistance = () => {
        const coords = coordIds.map(id => Number($(id).value));
        if (coords.some(v => !Number.isFinite(v)))
            return;
        const distance = Math.hypot(coords[2] - coords[0], coords[3] - coords[1]);
        $('travelDistance').value = String(Number(distance.toFixed(2)));
        saved.calcs.travelDistance = $('travelDistance').value;
        saved.calcs.travelDistanceMode = 'coordinates';
    };
    // Coordinates are authoritative unless the last deliberate edit was a manual distance.
    if (saved.calcs.travelDistanceMode !== 'manual')
        updateDistance();
    document.querySelectorAll('#content input,#content select').forEach(el => {
        const handle = () => {
            if (el.id === 'travelHull') syncTravelEngine();
            if (el.id === 'laser')
                syncMinedOre();
            saved.calcs[el.id] = el.value;
            if (coordIds.includes(el.id))
                updateDistance();
            else if (el.id === 'travelDistance')
                saved.calcs.travelDistanceMode = 'manual';
            save();
            calculate();
        };
        el.addEventListener('input', handle);
        if (coordIds.includes(el.id))
            el.addEventListener('change', handle);
    });
    calculate();
}

function equipmentTierMultiplier(shipTier, equipmentTier) {
    return Math.pow(0.8, Math.max(0, shipTier - equipmentTier));
}

function calculate() {
    let ore = read('ore'), q = read('quality') / 100, out = ore * q;
    $('oreout').innerHTML = unit(`${f(out, 3)} m³ refined · ${f(ore * read('oreprice') + fee(out))}c total · ${f(fee(out))}c processing fee`);
    let rec = D.printing.find(x => x.name === $('recipe').value), material = Object.values(rec.inputs_m3).reduce((a, b) => a + b, 0) * read('materialcost'), prod = material + fee(rec.base_fee_c), listing = read('listing');
    const listingCents = Math.round(listing * 100);
    const market = listing <= 0 || Math.abs(listing * 100 - listingCents) > 1e-7
        ? warnInfo(`Enter a positive price in whole cents.`)
        : `${f((listingCents - Math.round(listingCents * .02 * .98 ** rank('Market Negotiator'))) / 100 - prod)}c profit after the player market fee`;
    $('printout').innerHTML = unit(`${f(prod)}c production · ${time(duration(rec.base_seconds, 'Printer'))} printing · ${market} · Listing cap ${f(rec.listing_limit_c)}c${listing > rec.listing_limit_c ? ' · An above-cap order requires an immediate match for at least part of the quantity.' : ''}`);
    const hull = D.ships.find(ship => ship.name === $('travelHull').value);
    const engine = D.engines.find(item => item.name === $('travelengine').value);
    const dist = read('travelDistance');
    const expansions = read('expansions'), tanks = read('tanks');
    const charge = read('travelFuel');
    const fuelRate = (engine?.cartridge_pct_per_distance ?? 0) * .98 ** rank('Engine Efficiency');
    const powered = Boolean(engine?.cartridge_pct_per_distance && hull.cartridge_capacity);
    const invalidFit = !Number.isInteger(expansions) || !Number.isInteger(tanks) ||
        expansions + tanks > hull.utility_slots || (tanks > 0 && !hull.cartridge_capacity);
    if (invalidFit || (powered && charge > hull.cartridge_capacity * (1 + tanks) * 100)) {
        $('travelout').innerHTML = warnInfo('Fittings or loaded charge exceed the selected hull capacity.');
    } else {
        const poweredDistance = powered ? Math.min(dist, charge / fuelRate) : 0;
        const base = hull.integrated_drive ?? engine.seconds_per_distance;
        const unpowered = engine?.unfueled_seconds_per_distance ?? base;
        const fitting = engine ? equipmentTierMultiplier(hull.tier, engine.tier) : 1;
        const multiplier = hull.integrated_drive ? 1 / (1 + .025 * rank('Piloting')) : hull.travel_multiplier / fitting * (1 + .5 * expansions * .95 ** rank('Heavy Hauler')) *
            (1 + .1 * tanks) / (1 + .025 * rank('Piloting'));
        const seconds = (poweredDistance * base + (dist - poweredDistance) * unpowered) * multiplier;
        const maxDistance = hull.travel_limit;
        const warning = hull.tier > (skill('Captain') >= 30 ? 4 : skill('Captain') >= 20 ? 3 : skill('Captain') >= 10 ? 2 : 1)
            ? warnInfo('Captain level is insufficient for the selected ship.') : hull.name === 'Swarmkeeper I' && skill('Drone Operator') < 20 ? warnInfo('Swarmkeeper I requires Drone Operator level 20.') : '';
        $('travelout').innerHTML = unit(`${f(dist, 3)} distance · ${time(Math.ceil(seconds))} travel · ${Math.ceil(dist / maxDistance)} travel clicks (max ${maxDistance} distance/click) · ${f(poweredDistance * fuelRate)}% cartridge charge used ${warning}${fitting < 1 ? warnInfo(`Lower-tier engine: ${f((1-fitting)*100)}% speed penalty; travel time is multiplied by ${f(1/fitting,3)}.`) : ''}`);
    }
    let laser = D.mining_lasers.find(x => x.name === $('laser').value), drone = D.drone_specs.find(x => x.name === $('drone').value), oreName = $('minedore').value, minerBonus = rank(oreName.startsWith('Unrefined ') ? 'Veyran Alloy Miner' : oreName + ' Miner') * .02, rate = laser.mining_rate_m3_s * (1 + minerBonus) * equipmentTierMultiplier(read('droneTier'), laser.tier);
    let requested = Math.floor(read('dronen')), num = Math.min(requested, droneLimit()), cap = drone.cargo_m3 * (1 + .04 * rank('Drone Logistics')), spd = drone.seconds_per_distance / (1 + rank('Drone Operator') * .025), limit = droneLimit();
    let theoretical = Math.max(0, (num * cap / rate) / (2 * spd));
    const droneFuelRate = drone.fuel_m3_per_distance * .98 ** rank('Drone Fuel Efficiency');
    const tankRange = drone.tank_m3 / (2 * droneFuelRate);
    let droneTier = Math.max(1, Math.min(4, read('droneTier') || 1));
    if (laser.tier > droneTier || drone.tier > droneTier) {
        $('droneout').textContent = 'Choose a hull tier that supports the selected laser and drone bay.';
        $('dronedetails').textContent = '';
        return;
    }
    let actualDistance = read('droneDistance');
    let roundTripSeconds = 2 * actualDistance * spd;
    const canLaunch = actualDistance <= tankRange;
    let throughput = !canLaunch || !num ? 0 : roundTripSeconds > 0 ? num * cap / roundTripSeconds : Infinity;
    let netRate = Math.max(0, rate - throughput);
    let fillSeconds = netRate > 1e-10 ? read('shipcargo') / netRate : Infinity;
    let fuelPerTrip = 2 * actualDistance * droneFuelRate;
    let fuelPerSecond = canLaunch && roundTripSeconds > 0 ? num * fuelPerTrip / roundTripSeconds : 0;
    let fuelUntilFull = Number.isFinite(fillSeconds) ? fuelPerSecond * fillSeconds : Infinity;
    let fuelPerHour = fuelPerSecond * 3600;
    $('droneout').innerHTML = unit(`Maximum sustainable distance for the entered fleet: ${f(Math.min(tankRange, theoretical), 3)} distance units`);
    let notes = [];
    const laserFitting = equipmentTierMultiplier(droneTier, laser.tier);
    if (laserFitting < 1) notes.push(`Lower-tier mining laser: ${f((1-laserFitting)*100)}% mining speed penalty.`);
    if (!canLaunch)
        notes.push(`The drone cannot launch this route. Its full tank covers a round trip to a station up to ${f(tankRange)} distance away.`);
    if (droneTier > (skill('Captain') >= 30 ? 4 : skill('Captain') >= 20 ? 3 : skill('Captain') >= 10 ? 2 : 1))
        notes.push(`Captain skill is insufficient to pilot a T${droneTier} ship.`);
    if (requested > limit)
        notes.push(`Warning: Drone Operator skill level ${skill('Drone Operator')} permits only ${limit} drones.`);
    if (read('shipcargo') < cap)
        notes.push('Warning: Ship cargo capacity is smaller than one drone load.');
    if (laser.variant !== 'Standard')
        notes.push('Fueled mining lasers require cartridges and stop mining when cartridges run out; uninterrupted operation also requires ongoing cartridge supply.');
    if (laser.tier > (skill('Captain') >= 30 ? 4 : skill('Captain') >= 20 ? 3 : skill('Captain') >= 10 ? 2 : 1))
        notes.push('Warning: selected laser tier exceeds your Captain ship-tier unlock.');
    if (drone.tier > (skill('Captain') >= 30 ? 4 : skill('Captain') >= 20 ? 3 : skill('Captain') >= 10 ? 2 : 1))
        notes.push('Warning: selected drone tier exceeds your Captain ship-tier unlock.');
    $('dronedetails').innerHTML = unit(`<p>Mining rate: <b>${f(rate, 3)} m³/s</b> · Per-drone load: <b>${f(cap, 3)} m³</b> · Adjusted one-way drone time: <b>${f(spd, 3)} s/distance</b>.</p><div class="drone-metrics"><div><span>Entered distance</span><strong>${f(actualDistance, 3)}</strong></div><div><span>Drone hauling rate</span><strong>${Number.isFinite(throughput) ? f(throughput, 3) + ' m³/s' : 'Instantaneous (distance 0)'}</strong></div><div><span>Time until ship fills</span><strong>${Number.isFinite(fillSeconds) ? time(fillSeconds) : 'Sustainable / no fill'}</strong></div><div><span>Fuel per round trip, per drone</span><strong>${f(fuelPerTrip, 3)} m³</strong></div><div><span>${Number.isFinite(fillSeconds) ? 'Estimated drone fuel until full' : 'Estimated drone fuel per hour'}</span><strong>${f(Number.isFinite(fillSeconds) ? fuelUntilFull : fuelPerHour, 3)} m³</strong></div></div>${info('Estimates assume an initially empty ship, continuous mining, full-load drone trips, continuous average hauling, sufficient refueling supplies and no turnaround delays. Actual cargo fills in steps, so the true time may differ. Fuel use includes both outbound and return travel. Drones can refuel at either endpoint.')}${notes.length ? warnInfo(notes.map(x => `<p>${esc(x)}</p>`).join('')) : ''}`);
}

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
