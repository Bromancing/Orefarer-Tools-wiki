/* Orefarer Wiki v13  -  cart.js */

function cartUI() { let entries = Object.entries(saved.cart || {}); let rows = entries.map(([key, x]) => `<tr><td>${esc(x.name)}</td><td>${esc(x.kind)}</td><td><input class="cart-qty" type="number" min="0" step="any" data-key="${esc(key)}" value="${n(x.qty)}"></td><td><button class="action cart-remove" data-key="${esc(key)}">Remove</button></td></tr>`).join(''); return panel('Shopping Cart / Crafting Planner', `<p>Build a shopping list from refined materials, printed parts, fabricated equipment, and ships, containers, and blueprint production. Quantities of refined products are m³; all others are item counts.</p>${cartSection("selected","Selected items",`<div class="scroll"><table><thead><tr><th>Product</th><th>Type</th><th>Quantity</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="4">Your cart is empty. Add items from the catalog pages.</td></tr>'}</tbody></table></div>`)}${cartSection("quality","Ore quality settings",`<label class="quality-toggle"><input type="checkbox" id="mineSteel" ${saved.calcs.mineSteel === 'true' ? 'checked' : ''}> Use mined alloys for Steel and Titanium Steel</label><label class="quality-toggle"><input type="checkbox" id="individualQuality" ${saved.calcs.individualQuality === 'true' ? 'checked' : ''}> Set separate ore quality percentages</label><div class="fields"><label>Universal ore quality (%)<input type="number" id="cartquality" min="0.001" max="100" step="any" value="${stored('cartquality', '15')}" ${saved.calcs.individualQuality === 'true' ? 'disabled' : ''}></label><label>Ice purity (%)<input type="number" id="cartice" min="0.001" max="100" step="any" value="${stored('cartice', '85')}"></label></div><div id="individualQualityFields" class="fields" ${saved.calcs.individualQuality === 'true' ? '' : 'hidden'}>${ORE_ORDER.map(ore => `<label>${ore} quality (%)<input type="number" class="individual-quality" data-ore="${ore}" id="cartq_${ore}" min="0.001" max="100" step="any" value="${stored('cartq_' + ore, '15')}"></label>`).join('')}</div>`)}<div class="reset-tools"><button class="action" id="cartreset">Reset cart</button></div><div id="cartresults"></div>${info('Raw-ore estimates assume uniform ore quality for each resource. Refining, printing, fabrication and ship construction work durations are summed as work time, not wall-clock completion time; queues and parallel lanes can change elapsed time. Steel and Titanium Steel default to their conventional refining recipes. Other alloys require a Veyran alloy refinery. Universal quality is the mined alloy quality. Separate qualities use both source deposits and the alloy ratio. Blueprint acquisition is separate unless you also add its production to the cart. Specialization source blueprints remain supply requirements. Copy-source craft ownership is required and is not purchased in the estimate. Material and time totals use proportional batches. Available batch sizes and rounding can change actual requirements. Ship construction times are fixed base values, reduced when a job starts with Shipwright talents. These estimates do not include mining or hauling time.')}`); }

function planCart(entries, inventory = {}) {
    const totals = {}, direct = {}, indirect = {}, used = {}, remaining = {...inventory};
    const path = new Set();
    function demand(kind, name, qty, isDirect) {
        const key = kind + "|" + name;
        add(totals, key, qty); add(isDirect ? direct : indirect, key, qty);
        const take = Math.min(qty, n(remaining[key]));
        remaining[key] = n(remaining[key]) - take; add(used, key, take);
        return qty - take;
    }
    let raw = {}, refined = {}, blueprints = {}, crystals = {}, stages = { refining: 0, printing: 0, fabrication: 0, shipbuilding: 0, blueprints: 0 }, costs = { refining: 0, printing: 0, fabrication: 0, blueprints: 0 }, missing = [];
    const qualityValue=(id,def)=>n($(id)?.value??saved.calcs[id]??def);
    let quality = Math.max(.00001, Math.min(100, qualityValue('cartquality',15))) / 100;
    const oreQuality = name => saved.calcs.individualQuality === 'true' ? Math.max(.00001,Math.min(100,qualityValue('cartq_'+name,15)))/100 : quality;
    const iceQuality = Math.max(.00001,Math.min(100,qualityValue('cartice',85)))/100;

    const add = (obj, k, v) => { obj[k] = (obj[k] || 0) + v; };
    const refine = (name, qty, depth = 0, isDirect = false) => { qty = demand("refined", name, qty, isDirect); if (qty <= 0)
        return; if (depth > 12) {
        missing.push('Circular recipe: ' + name);
        return;
    } add(refined, name, qty); const recipe = D.refining.products[name];
    if (recipe && !(saved.calcs.mineSteel === 'true' && D.alloys.some(a => a.name === name))) {
        const batches = qty / recipe.output;
        stages.refining += duration(recipe.seconds * batches, 'Refiner');
        costs.refining += fee(qty);
        for (const [ingredient, amount] of Object.entries(recipe.inputs))
            refine(ingredient, amount * batches, depth + 1);
        return;
    } if (name === 'Water') {
        add(raw, 'Ice', demand('raw', 'Ice', qty / iceQuality, false));
        stages.refining += duration(5 * qty / iceQuality, 'Refiner');
        costs.refining += fee(qty);
        return;
    } if (D.resources.includes(name) && name !== 'Ice') {
        add(raw, name, demand('raw', name, qty / oreQuality(name), false));
        stages.refining += duration(10 * qty / oreQuality(name), 'Refiner');
        costs.refining += fee(qty);
        return;
    }
    const alloy = D.alloys.find(a => a.name === name);
    if (alloy) {
        const yieldFraction = saved.calcs.individualQuality === 'true'
            ? Math.max(0, 1 - Math.abs(oreQuality(alloy.primary) - alloy.share) -
                Math.abs(oreQuality(alloy.secondary) - (1 - alloy.share))) : quality;
        if (!yieldFraction) {
            missing.push('The entered deposit qualities give zero ' + name + ' yield.');
            return;
        }
        const amount = qty / yieldFraction;
        add(raw, 'Unrefined ' + name, demand('raw', 'Unrefined ' + name, amount, false));
        stages.refining += duration(10 * amount, 'Refiner');
        costs.refining += fee(qty);
        return;
    }
    missing.push('Unknown refined material: ' + name); };
    const printed = (name, qty, isDirect = false) => { qty = demand("printed", name, qty, isDirect); if (!qty) return; let r = D.printing.find(x => x.name === name); if (!r) {
        missing.push('Missing printing recipe: ' + name);
        return;
    } stages.printing += qty * duration(r.base_seconds, 'Printer'); costs.printing += qty * fee(r.base_fee_c); for (let [k, v] of Object.entries(r.inputs_m3))
        refine(k, qty * v); };
    const component = (name, qty, isDirect = false) => {
        if ((D.crystal_items||[]).some(x=>x.name===name)) { const needed=demand('crystal',name,qty,isDirect); if(needed)add(crystals,name,needed); return; }
        if (D.printing.some(r => r.name === name)) return printed(name, qty, isDirect);
        const recipe = D.fabrication_recipes.find(r => r.name === name);
        if (!recipe) {
            missing.push('No production recipe for ' + name + '.');
            return;
        }
        if (path.has(name)) { missing.push("Circular component: " + name); return; }
        qty = demand("fabricated", name, qty, isDirect); if (!qty) return;
        path.add(name);
        stages.fabrication += qty * duration(recipe.base_seconds, 'Fabricator');
        costs.fabrication += qty * fee(recipe.base_fee_c);
        for (const [material, amount] of Object.entries(recipe.inputs_m3||{})) refine(material,qty*amount);
        for (const [part, amount] of Object.entries(recipe.inputs_items))
            component(part, qty * amount, isDirect && entries.some(x => x.name === name && (x.kind === "fabricated" || x.kind === "laser")));
        path.delete(name);
    };
    const makeBlueprint = (name,qty,isDirect=false) => {
        qty=demand('blueprint',name,qty,isDirect);if(!qty)return;
        if(path.has(name)){missing.push('Circular blueprint: '+name);return;}
        const b=D.blueprints.find(x=>x.name===name);
        if(!b){missing.push('Unknown blueprint: '+name);return;}
        path.add(name);stages.blueprints+=qty*duration(b.seconds,'Blueprint Engineer');costs.blueprints+=qty*b.fee;
        for(const [part,amount] of Object.entries(b.requirements||{})) {
            if(D.blueprints.some(x=>x.name===part))add(blueprints,part,qty*amount);
            else if(isRefinedName(part))refine(part,qty*amount);
            else component(part,qty*amount);
        }
        path.delete(name);
    };
    for (let x of entries) {
        let qty = n(x.qty);
        if (!qty)
            continue;
        if(x.kind!=='refined'&&!Number.isInteger(qty)){missing.push('Whole item quantities required: '+x.name);continue;}
        if (x.kind === 'refined')
            refine(x.name, qty, 0, true);
        else if (x.kind === 'printed')
            printed(x.name, qty, true);
        else if (x.kind === 'laser' || x.kind === 'fabricated')
            component(x.name, qty, true);
        else if (x.kind === 'blueprint') makeBlueprint(x.name,qty,true);
        else if (x.kind === 'ship') {
            const blueprint = D.blueprints.find(b => b.craft === x.name);
            const ship = D.ships.find(s => s.name === (blueprint?.model || x.name));
            if (!ship) {
                missing.push('Unknown ship: ' + x.name);
                continue;
            }
            for (let [k, v] of Object.entries(ship.construction_materials_m3))
                refine(k, qty * v, 0, true);
            if (blueprint) add(blueprints, blueprint.name, qty); else missing.push("Missing blueprint: " + x.name);
            for (const [part, amount] of Object.entries(ship.construction_items)) component(part, amount * qty, true);
            stages.shipbuilding += qty * ship.construction_hours * 3600 / (1 + rank('Shipwright') * .02);
        }
    }
    for(const [name,qty] of Object.entries(blueprints)) {
        const produced=entries.filter(x=>x.kind==='blueprint'&&x.name===name).reduce((s,x)=>s+n(x.qty),0);
        blueprints[name]=Math.max(0,qty-produced);
        if(!blueprints[name])delete blueprints[name];
    }
    return {raw, refined, blueprints, crystals, stages, costs, missing, totals, direct, indirect, used};
}

function cartSection(id, title, body) {
    const closed = saved.calcs.cartCollapsed || {};
    return `<details class="cart-section" data-section="${id}" ${closed[id] ? '' : 'open'}><summary>${title}</summary><div class="cart-section-body">${body}</div></details>`;
}
function clampOwned(value, max) {
    return Math.min(max, Math.max(0, Number(value) || 0));
}
function cartBreakdown() {
    const entries = Object.values(saved.cart || {});
    const gross = planCart(entries);
    const inventory = saved.calcs.cartInventory ||= {};
    const checked = saved.calcs.cartChecked ||= {};
    const detailed = saved.calcs.cartDetails === 'true';
    const effective = {};
    for (const key of Object.keys(gross.totals)) {
        inventory[key] = clampOwned(inventory[key], gross.totals[key]);
        effective[key] = checked[key] ? gross.totals[key] : inventory[key];
    }
    const net = planCart(entries, effective);
    const order = (a,b) => oreOrder(a)-oreOrder(b) || a.localeCompare(b);
    function section(kind, title) {
        const keys = Object.keys(gross.totals).filter(k => k.startsWith(kind+'|')).sort((a,b)=>order(a.split('|')[1],b.split('|')[1]));
        const rows = keys.map(key => {
            const name = key.split('|')[1], required = gross.totals[key];
            const needed = Math.max(0,(net.totals[key]||0)-(net.used[key]||0));
            const locked = !!checked[key], disabled = locked ? 'disabled' : '';
            const steps = ['raw','refined'].includes(kind) ? [10,100,1000] : [1,5,10];
            const buttons = [...steps.slice().reverse().map(x=>-x),...steps].map(x=>`<button type="button" class="action cart-step" data-key="${esc(key)}" data-delta="${x}" ${disabled}>${x>0?'+':''}${x}</button>`).join('');
            return `<tr class="${locked?'cart-completed':''}"><td>${esc(name)}</td><td>${f(required,2)}</td>${detailed?`<td>${f(gross.direct[key]||0,2)}</td><td>${f(gross.indirect[key]||0,2)}</td>`:''}<td><div class="owned-controls"><input aria-label="Owned ${esc(name)}" class="cart-owned" data-key="${esc(key)}" type="number" min="0" max="${required}" step="${['raw','refined'].includes(kind)?'any':'1'}" value="${effective[key]}" ${disabled}><button class="action cart-max" data-key="${esc(key)}" ${disabled}>Max</button></div><div class="owned-steps">${buttons}</div></td><td>${f(needed,2)}</td><td><button class="action cart-complete" data-key="${esc(key)}">${locked?'Undo':'Completed'}</button></td></tr>`;
        }).join('');
        return cartSection(kind,title,`<div class="scroll"><table><thead><tr><th>Component</th><th>Gross required</th>${detailed?'<th>Direct</th><th>Indirect</th>':''}<th>Owned</th><th>Remaining</th><th>Status</th></tr></thead><tbody>${rows||'<tr><td colspan="8">None</td></tr>'}</tbody></table></div>`);
    }
    $('cartresults').innerHTML = `${net.missing.length||gross.missing.length?'<p class="warn-label">Incomplete estimate: '+esc([...new Set([...gross.missing,...net.missing])].join('; '))+'</p>':''}<label><input type="checkbox" id="cartDetails" ${detailed?'checked':''}> Show direct and indirect quantities</label><p class="small muted">Gross totals include every dependency. Owned and completed items reduce remaining requirements. Undo restores the previous owned quantity. Raw inventory reduces mining requirements, not refining work.</p>${cartSection('blueprints','Blueprints to supply separately',table(['Blueprint','Copies'],Object.entries(net.blueprints)))}${Object.keys(gross.totals).some(k=>k.startsWith('crystal|'))?section('crystal','Crystals to supply')+'<p class="small muted">Crystals must be supplied from inventory, refining drops or the market. No guaranteed ore quantity or purchase price is assumed; crystal acquisition is not included in processing fees.</p>':''}${section('raw','Raw resources required')}${section('refined','Refined materials required')}${section('printed','Total printed components required')}${section('fabricated','Total fabricated components required')}${section('blueprint','Blueprint production')}${cartSection('work','Remaining processing work',table(['Stage','Work time'],Object.entries(net.stages).map(([k,v])=>[k,time(v)])))}${cartSection('fees','Remaining processing fees',table(['Stage','Credits'],Object.entries(net.costs).map(([k,v])=>[k,f(v,2)+'c']))+`<p class="result">Total processing fees: ${f(Object.values(net.costs).reduce((a,b)=>a+b,0),2)}c</p>` )}`;
    function update(key,value) {
        if (checked[key]) return;
        inventory[key] = clampOwned(value,gross.totals[key]);
        save(); cartBreakdown();
    }
    $('cartDetails').onchange = e => { saved.calcs.cartDetails=String(e.target.checked); save(); cartBreakdown(); };
    document.querySelectorAll('.cart-owned').forEach(el=>el.onchange=()=>update(el.dataset.key,el.value));
    document.querySelectorAll('.cart-max').forEach(el=>el.onclick=()=>update(el.dataset.key,gross.totals[el.dataset.key]));
    document.querySelectorAll('.cart-step').forEach(el=>el.onclick=()=>update(el.dataset.key,(inventory[el.dataset.key]||0)+Number(el.dataset.delta)));
    document.querySelectorAll('.cart-complete').forEach(el=>el.onclick=()=>{const key=el.dataset.key; checked[key]=!checked[key]; save(); cartBreakdown();});
    document.querySelectorAll('.cart-section').forEach(el=>el.ontoggle=()=>{(saved.calcs.cartCollapsed ||= {})[el.dataset.section]=!el.open;save();});
    save();
}

function bindCart() { document.querySelectorAll('.cart-qty').forEach(el => el.oninput = () => { let x = saved.cart[el.dataset.key]; if (!x)
    return; x.qty = n(el.value); if (!x.qty)
    delete saved.cart[el.dataset.key]; save(); cartBreakdown(); }); document.querySelectorAll('.cart-remove').forEach(el => el.onclick = () => { delete saved.cart[el.dataset.key]; save(); render(); }); $('mineSteel').onchange = () => { saved.calcs.mineSteel = String($('mineSteel').checked); save(); cartBreakdown(); }; $('individualQuality').onchange = () => { saved.calcs.individualQuality = String($('individualQuality').checked); $('cartquality').disabled = $('individualQuality').checked; $('individualQualityFields').hidden = !$('individualQuality').checked; save(); cartBreakdown(); }; for (let id of ['cartquality', 'cartice', ...ORE_ORDER.map(x => 'cartq_' + x)])
    $(id).oninput = () => { saved.calcs[id] = $(id).value; save(); cartBreakdown(); }; $('cartreset').onclick = () => { saved.cart = {}; delete saved.calcs.cartInventory; delete saved.calcs.cartChecked; save(); render(); }; cartBreakdown(); }
