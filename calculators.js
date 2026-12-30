/* Calculator controls. All arithmetic shared with the optimizers lives in mechanics.js. */
const M = OrefarerMath;
function calcField(id,label,value,attrs='') {
    return `<label>${label}<input data-calc id="${id}" type="number" ${attrs.includes('min=')?'':'min="0"'} ${attrs.includes('step=')?'':'step="any"'} value="${stored(id,value)}" ${attrs}></label>`;
}
function calcSelect(id,label,values,def) {
    const current=saved.calcs[id]??def;
    return `<label>${label}<select data-calc id="${id}">${values.map(x=>{const v=typeof x==='string'?x:x.value;return `<option value="${esc(v)}" ${String(current)===String(v)?'selected':''}>${esc(typeof x==='string'?x:x.label)}</option>`;}).join('')}</select></label>`;
}
function raritySelect(id,label,def=0) {return calcSelect(id,label,D.tuning.rarities.map(x=>({value:x.rank,label:x.name})),def);}
function laserOptions() {
    const ores=[...new Set(D.mining_lasers.map(x=>x.ore))].sort((a,b)=>oreOrder(a)-oreOrder(b)||a.localeCompare(b));
    return ores.map(ore=>`<optgroup label="${esc(ore)}">${D.mining_lasers.filter(x=>x.ore===ore).sort((a,b)=>a.tier-b.tier).map(x=>`<option value="${esc(x.name)}"${selected('laser',x.name)}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
}
function travelPanel() {
    const hulls=D.ships.filter(x=>x.category==='Ships'&&!x.remote_only).sort(sortName);
    return panel('Travel',`<p>Normal flight includes hull speed, engine tier, fittings, Piloting and tuning. Slingshot mode calculates one direct station-to-station leg, not a route through the network.</p><div class="fields">
    ${['x1','y1','x2','y2'].map((id,i)=>`<label>${['Start X','Start Y','End X','End Y'][i]}<input data-calc id="${id}" type="number" step="1" value="${stored(id,[0,0,3,4][i])}"></label>`).join('')}
    ${calcField('travelDistance','Distance (or enter coordinates)',5)}
    ${calcSelect('travelHull','Piloted ship',hulls.map(x=>x.name),'Delver I')}
    <label>Engine<select data-calc id="travelengine"></select></label>
    ${calcSelect('travelMode','Travel mode',[{value:'engine',label:'Engine flight'},{value:'slingshot',label:'Slingshot leg'}],'engine')}
    ${calcField('expansions','Fitted Cargo Expansions',0,'step="1"')}${calcField('tanks','Fitted Auxiliary Fuel Tanks',0,'step="1"')}
    ${raritySelect('engineTuning','Engine tuning')}${calcField('engineTuneRemaining','Tuning distance remaining',1000)}
    </div><details class="advanced"><summary>Slingshot options</summary><div class="fields">
    ${calcSelect('slingshotBoost','Acceleration',[{value:5,label:'5x / 1 Silver Coin'},{value:7.5,label:'7.5x / 3 Silver Coins'},{value:10,label:'10x / 6 Silver Coins'}],5)}
    ${calcField('slingshotBase','In-game Slingshot base s/distance (0 = estimate)',0)}${calcField('slingshotQueue','Queue delay in seconds',0)}
    </div><p class="small muted">The client uses a server-provided base engine time for Slingshots. The default estimates it from hull, tier and fittings, without Piloting or tuning. Enter the actual base value to override. Higher accelerations require base times strictly above 60 or 120 s/distance. The distance cap remains unchanged.</p></details>
    ${resetButton('travel')}<div id="travelout" class="result" aria-live="polite"></div>`);
}
function miningPanel() {
    const hulls=D.ships.filter(x=>x.category==='Ships'&&x.mining_mounts).sort(sortName);
    return panel('Mining and sustainable drone hauling',`<p>Compare extraction, purified cargo and drone transport. The selected stream is modeled separately from any other resource or random dust.</p><div class="fields">
    ${calcSelect('miningHull','Mining ship',hulls.map(x=>x.name),'Delver I')}
    <label>Mining laser<select data-calc id="laser">${laserOptions()}</select></label><label>Resource<select data-calc id="minedore"></select></label>
    ${calcSelect('miningSpecialized','Specialized hull laser',[{value:'no',label:'No'},{value:'yes',label:'Yes / +25%'}],'no')}
    ${calcField('miningExpansions','Cargo Expansions fitted',0,'step="1"')}
    ${calcField('shipcargo','Usable ship cargo (m3, editable)',120)}${calcField('initialCargo','Starting cargo (m3)',0)}
    ${calcField('miningPurity','Ore purity (%)',25,'max="100"')}
    ${calcSelect('purifierTier','Ore Purifier',[{value:0,label:'None'},{value:3,label:'T3 / 15% of waste'},{value:4,label:'T4 / 20% of waste'}],0)}
    ${raritySelect('laserTuning','Laser tuning')}${calcField('laserTuneRemaining','Tuning ore volume remaining (m3 extracted)',10000)}
    ${calcField('miningTools','Simultaneously active mining tools',1,'step="1" max="2"')}
    ${calcField('miningHours','Forecast hours',8,'max="168"')}${calcField('droneDistance','One-way distance to station',5)}
    <label>Drone bay<select data-calc id="miningBay"></select></label><label>Total drone bay capacity<input id="bayCapacity" type="number" readonly></label>
    </div><input id="droneTier" type="hidden"><div id="laserresource" class="mining-resource-title"></div>${fleetUI()}
    ${resetButton('drone')}<div id="droneout" class="result" aria-live="polite"></div><div id="dronedetails"></div>
    <p class="small muted">The trip simulation starts with drones aboard and assumes continuous fuel and free destination storage. It includes waiting for full loads, round trips, cargo pauses and tuning depletion. Server ticks, unloading delays, mixed cargo slot packing and asteroid depletion are excluded. With two active tools, the chosen laser gets half power; the other tool's cargo is not included. Reduce usable cargo to reserve space for it.</p>`);
}
function calcUI() {
    return panel('Ore refining cost',`<p>The ore market quotes credits per m3 of refined yield, not raw volume.</p><div class="fields">${calcField('ore','Ore quantity (m3)',100)}${calcField('quality','Quality (%)',15,'max="100"')}${calcField('oreprice','Purchase price (credits)',3.98)}${calcSelect('orePriceBasis','Price applies to',[{value:'yield',label:'Each m3 of refined yield'},{value:'raw',label:'Each m3 of raw ore'}],'yield')}${calcSelect('oreType','Ore type',['Ordinary ore','Ice'],'Ordinary ore')}</div>${resetButton('ore')}<div id="oreout" class="result" aria-live="polite"></div>`) +
    panel('Printing and market',`<div class="fields">${calcSelect('recipe','Printed item',D.printing.slice().sort(sortName).map(x=>x.name),'T4 Station Design Package')}${calcField('printQty','Number of prints',1,'step="1" max="100"')}${calcField('materialcost','Uniform refined price (credits/m3)',50)}${calcSelect('printingPriceMode','Material pricing',['Uniform','Individual'],'Individual')}${calcField('listing','Sale price per item (credits)',500)}</div><div id="printprices"></div>
    <details class="advanced"><summary>Specialized printing station</summary><div class="fields">${calcSelect('printSpecialty','Station specialty',['None',...D.resources.filter(x=>x!=='Ice')],'None')}${calcSelect('printFamily','Printing specialization',['None',...D.specializations.map(x=>x.name)],'None')}${calcSelect('printLocalOre','Use station-specialty ore',['No','Yes'],'No')}${calcField('printOreQuality','Local ore purity (%)',25,'max="100"')}</div><p class="small muted">Eligible prints run 50% faster. Local ore is automatically refined first; its extra processing time and refining fee are included here. No market buying fees, mining, hauling or queue delays are included.</p></details>${resetButton('printing')}<div id="printout" class="result" aria-live="polite"></div>`) + travelPanel() + miningPanel();
}
function syncMinedOre() {
    const laser=D.mining_lasers.find(x=>x.name===$('laser')?.value),select=$('minedore');if(!laser||!select)return;
    const current=select.value||saved.calcs.minedore;
    select.innerHTML=laser.targets.map(x=>`<option>${esc(x)}</option>`).join('');
    select.value=laser.targets.includes(current)?current:laser.targets[0];
    saved.calcs.minedore=select.value;
    $('laserresource').textContent='Resource being mined: '+select.value;
}
function syncTravelEngine() {
    const hull=D.ships.find(x=>x.name===$('travelHull')?.value),select=$('travelengine');if(!hull||!select)return;
    const current=select.value||saved.calcs.travelengine;
    const engines=D.engines.filter(x=>x.tier<=hull.tier);
    select.innerHTML=hull.integrated_drive?'<option>Integrated drive</option>':engines.map(x=>`<option>${esc(x.name)}</option>`).join('');
    if(!hull.integrated_drive)select.value=engines.some(x=>x.name===current)?current:engines.at(-1)?.name;
    select.disabled=!!hull.integrated_drive;
    saved.calcs.travelengine=select.value;
    $('tanks').disabled=!hull.fuel_slots;if(!hull.fuel_slots){$('tanks').value='0';saved.calcs.tanks='0';}
}
function syncMiningHull(updateCargo=false) {
    const hull=D.ships.find(x=>x.name===$('miningHull')?.value);if(!hull)return;
    $('droneTier').value=hull.tier;
    const bay=$('miningBay'),current=bay.value||saved.calcs.miningBay;
    const bays=D.fabrication_recipes.filter(x=>x.spec.type==='drone_bay'&&x.tier<=hull.tier);
    bay.innerHTML=hull.drone_bays?bays.map(x=>`<option>${esc(x.name)}</option>`).join(''):'<option>No drone bay mount</option>';
    if(hull.drone_bays)bay.value=bays.some(x=>x.name===current)?current:bays.at(-1)?.name;
    bay.disabled=!hull.drone_bays;saved.calcs.miningBay=bay.value;
    const selectedBay=D.fabrication_recipes.find(x=>x.name===bay.value);
    $('bayCapacity').value=selectedBay?(selectedBay.spec.capacity*hull.drone_bays):0;
    if(updateCargo || saved.calcs.shipcargo===undefined){$('shipcargo').value=String(hull.cargo_slots*hull.slot_depth_m3*(1+read('miningExpansions'))*(1+.05*rank('Cargo Management')));saved.calcs.shipcargo=$('shipcargo').value;}
}
function priceDefault(name) {return name==='Gold'?100:name==='Silver'?75:name==='Titanium Steel'?80.06:D.alloys.some(x=>x.name===name)?115:50;}
function printPriceFields() {
    if(!$('printprices'))return;
    const rec=D.printing.find(x=>x.name===$('recipe').value);if(!rec)return;
    const individual=$('printingPriceMode').value==='Individual';
    $('printprices').hidden=!individual;$('materialcost').disabled=individual;
    $('printprices').innerHTML=individual?`<div class="fields material-prices">${Object.keys(rec.inputs_m3).map(name=>`<label>${esc(name)} / m3<input data-material-price="${esc(name)}" type="number" min="0" step="0.01" value="${esc(saved.calcs['materialPrice:'+name]??priceDefault(name))}"></label>`).join('')}</div>`:'';
    document.querySelectorAll('[data-material-price]').forEach(el=>el.oninput=()=>{saved.calcs['materialPrice:'+el.dataset.materialPrice]=el.value;save();calculate();});
}
function bindCalcs() {
    if($('travelHull'))syncTravelEngine();if($('miningHull')){syncMinedOre();syncMiningHull();bindFleet();}printPriceFields();
    const coords=['x1','y1','x2','y2'];
    const syncDistance=()=>{const [a,b,c,d]=coords.map(id=>Number($(id).value));if(![a,b,c,d].every(Number.isFinite))return;$('travelDistance').value=String(Math.hypot(c-a,d-b));saved.calcs.travelDistance=$('travelDistance').value;saved.calcs.travelDistanceMode='coordinates';};
    if($('travelHull')&&saved.calcs.travelDistanceMode!=='manual')syncDistance();
    document.querySelectorAll('[data-calc]').forEach(el=>el.oninput=()=>{
        saved.calcs[el.id]=el.value;
        if(el.id==='travelHull')syncTravelEngine();
        if(el.id==='laser')syncMinedOre();
        if(['miningHull','miningExpansions','miningBay'].includes(el.id))syncMiningHull(el.id!=='miningBay');
        if(['recipe','printingPriceMode'].includes(el.id))printPriceFields();
        if(el.id==='engineTuning'){$('engineTuneRemaining').value=read(el.id)*1000;saved.calcs.engineTuneRemaining=$('engineTuneRemaining').value;}
        if(el.id==='laserTuning'){$('laserTuneRemaining').value=read(el.id)*10000;saved.calcs.laserTuneRemaining=$('laserTuneRemaining').value;}
        if(coords.includes(el.id))syncDistance();else if(el.id==='travelDistance')saved.calcs.travelDistanceMode='manual';
        save();calculate();invalidateOptimization();
    });calculate();
}
const equipmentTierMultiplier=M.tierPenalty;
function travelInputs(R=rank) {
    return {rank:R,hull:D.ships.find(x=>x.name===$('travelHull')?.value),engine:D.engines.find(x=>x.name===$('travelengine')?.value),distance:read('travelDistance'),expansions:read('expansions'),tanks:read('tanks'),tuning:read('engineTuning'),remaining:read('engineTuneRemaining'),mode:$('travelMode')?.value||'engine',acceleration:read('slingshotBoost')||5,slingshotBase:read('slingshotBase'),queueSeconds:read('slingshotQueue')};
}
function calculate() {
    if($('oreout')){
        const q=read('quality');if(q>100||q<=0){$('oreout').innerHTML=warnInfo('Enter ore purity above 0% and no greater than 100%.');}else{
        const out=M.cents(read('ore')*q/100),rawPrice=$('orePriceBasis').value==='raw',cost=(rawPrice?read('ore'):out)*read('oreprice'),seconds=read('ore')*($('oreType').value==='Ice'?5:10);
        $('oreout').innerHTML=`${f(out)} m3 refined &middot; ${f(cost+fee(out))} credits including ${f(fee(out))} refining fee &middot; ${time(duration(seconds,'Refiner'))} processing. Purchase value: ${f(cost)} credits.`;}
    }
    if($('printout'))calculatePrint();
    if($('travelout')){
        const o=travelInputs(),r=M.travel(o);
        if(r.error)$('travelout').innerHTML=warnInfo(esc(r.error));else{
            const warnings=[];if(skill('Captain')<Math.max(1,(o.hull.tier-1)*10))warnings.push('Captain level is below this hull\'s requirement.');
            if(o.hull.name==='Swarmkeeper I'&&skill('Drone Operator')<20)warnings.push('Swarmkeeper I also requires Drone Operator level 20.');
            if(r.fit<1)warnings.push(`${f((1-r.fit)*100)}% engine speed penalty from tier mismatch.`);
            const text=r.mode==='slingshot'?`${time(r.seconds)} flight + ${time(r.queueSeconds)} queue = ${time(r.totalSeconds)} total &middot; ${r.coins} Silver Coin(s) &middot; maximum direct distance ${r.maxDistance}. ${r.estimatedBase?'Slingshot base-time estimate; check the in-game preview.':'Uses your entered in-game Slingshot base time.'}`:`${time(r.seconds)} travel &middot; ${r.clicks} travel click(s), max ${r.maxDistance} distance per click &middot; ${f(r.tunedDistance)} tuned distance used &middot; ${f(r.remaining)} tuning remaining. No engine fuel consumed.`;
            $('travelout').innerHTML=text+warnings.map(x=>warnInfo(esc(x))).join('');
        }
    }
    if($('droneout'))calculateFleet();
}
function calculatePrint() {
    const r=D.printing.find(x=>x.name===$('recipe').value),count=read('printQty'),priceMode=$('printingPriceMode').value;
    if(!r)return;
    if(!Number.isInteger(count)||count<1||count>100){$('printout').innerHTML=warnInfo('Choose 1 to 100 prints in one batch.');return;}
    const material=Object.entries(r.inputs_m3).reduce((sum,[name,v])=>sum+v*(priceMode==='Individual'?n(saved.calcs['materialPrice:'+name]??priceDefault(name)):read('materialcost')),0);
    const station=$('printSpecialty').value,family=D.specializations.find(x=>x.name===$('printFamily').value),stationId=Object.keys(D.item_names).find(x=>D.item_names[x]===station);
    const specialized=!!family?.eligibleSpecialties.includes(stationId)&&family.recipeIds.includes(r.id);
    let extraFee=0,extraTime=0,raw=0;
    if($('printLocalOre').value==='Yes'){
        const q=read('printOreQuality')/100;if(!specialized||!r.inputs_m3[station]||q<=0||q>1){$('printout').innerHTML=warnInfo('Local ore requires a matching station specialty, an eligible print family, and purity above 0% and no greater than 100%.');return;}
        raw=r.inputs_m3[station]*count/q;extraTime=duration(raw*10/2,'Refiner');extraFee=fee(r.inputs_m3[station]*count);
    }
    const prod=material*count+fee(r.base_fee_c*count)+extraFee,gross=read('listing')*count,market=M.market(gross,rank('Market Negotiator'));
    $('printout').innerHTML=`<strong>${f(prod/count)} credits per item</strong> &middot; ${f(prod)} total for ${count}<br>Materials: ${f(material*count)} &middot; printing: ${f(fee(r.base_fee_c*count))} &middot; local refining: ${f(extraFee)} credits<br>Processing: ${time(duration(r.base_seconds*count,'Printer')/(specialized?1.5:1)+extraTime)}${specialized?' (50% faster printing)':''}${raw?` &middot; ${f(raw)} m3 local ${esc(station)} ore`:''}<br>Listing fee: ${f(market.listing)} &middot; sale fee: ${f(market.sale)} &middot; net profit: <strong>${f(market.net-prod)} credits</strong><br>Estimated break-even per item: ${f(M.breakEven(prod/count,rank('Market Negotiator')))} credits<p class="small muted">Local ore is valued at its refined yield using the material price above. Fees are rounded in cents; partial fills and per-order rounding can change actual proceeds.</p>`;
}
function sharedCalculatorPanel(kind){return kind==='travel'?travelPanel():miningPanel();}
