/* Orefarer Wiki v13 — pages.js */
function render() {
    let s = '';
    s += renderOverviewPage();
    if(active === 'Overview') s = panel('New to Orefarer?', '<p>Feeling overwhelmed or confused? Check out our advice section.</p><button class="action" data-goto="Advice for New Players / FAQ">Advice for New Players / FAQ</button>') + s;
    if(active === 'Advice for New Players / FAQ') s += advicePage();
    if(['Talent Optimizer','Mining & Drone Optimizer','Production Efficiency','Talent Allocation Planner'].includes(active)) s += newOptimizerPage();
    if(active === 'Patch Notes') s += patchPage();
    s += renderResourcesRefiningPage();
    s += recipeBrowser();
    if (active === 'Legacy Content') s += legacyPage();
    s += renderStationsProjectsPage();
    s += renderSkillsTalentsPage();
    s += renderCalculatorsPage();
    s += renderShoppingCartPage();
    $('content').innerHTML = unit(s || '<p>No matching entries.</p>');
    addPageContents();
    if (active === 'Overview') insertPreviousReleases();
    if (active === 'Skills & Talents')
        bindProfile();
    if (active === 'Calculators')
        { bindCalcs(); }
    if (active === 'Resources & Refining')
        bindRefining();
    bindNewOptimizer();
    bindCartControls($('content'));
    bindRecipeBrowser();
    if (active === 'Ships') bindShipVariants();
    if (active === 'Shopping Cart')
        bindCart();
    document.querySelectorAll('[data-reset]').forEach(b => b.onclick = () => {
        if (b.dataset.reset === 'all')
            resetAll();
        else if (b.dataset.reset === 'refining') {
            delete saved.calcs.refineqty;
            delete saved.calcs.refineq;
            save();
            render();
        }
        else if (b.dataset.reset === 'ore') {
            ['ore', 'quality', 'oreprice'].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
        else if (b.dataset.reset === 'printing') {
            ['recipe', 'materialcost', 'listing'].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
        else if (b.dataset.reset === 'travel') {
            ['x1', 'y1', 'x2', 'y2', 'travelDistance', 'travelDistanceMode', 'travelengine', 'travelHull', 'travelFuel', 'expansions', 'tanks', 'travelTier'].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
        else if (b.dataset.reset === 'drone') {
            ['laser', 'minedore', 'drone', 'dronen', 'shipcargo', 'droneDistance', 'droneTier','fleet','bayCapacity','miningPurity'].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
    });
    document.querySelectorAll('[data-expand]').forEach(b => b.onclick = () => { let area = b.closest('.panel'); area.querySelectorAll('details.recipe').forEach(d => d.open = b.dataset.expand === 'all'); });
    document.querySelectorAll('[data-goto]').forEach(a => a.onclick = e => { e.preventDefault(); active = a.dataset.goto; $('search').value = ''; draw(); });
}

function bindCartControls(root) {
    root.querySelectorAll('.cart-control').forEach(control => {
        let input = control.querySelector('.catalog-qty'), button = control.querySelector('.add-cart'), status = control.querySelector('.cart-status'), kind = button.dataset.cartKind, name = button.dataset.cartName, key = cartKey(kind, name);
        const normalize = x => Math.max(0, Math.floor(n(x)));
        const refresh = () => { let qty = saved.cart?.[key]?.qty || 0; button.textContent = qty ? 'Remove from cart' : 'Add to cart'; button.classList.toggle('in-cart', !!qty); status.textContent = qty ? 'In cart: ' + f(qty, 2) : 'Not in cart'; };
        const update = qty => {
            qty = normalize(qty);
            input.value = qty;
            if (qty)
                saved.cart[key] = { kind, name, qty };
            else
                delete saved.cart[key];
            save();
            refresh();
        };
        input.addEventListener('input', () => {
            if (input.value === '')
                return;
            update(input.value);
        });
        input.addEventListener('change', () => update(input.value));
        button.addEventListener('click', () => {
            if (saved.cart[key])
                update(0);
            else
                update(Math.max(1, normalize(input.value)));
        });
        control.querySelectorAll('.cart-increment').forEach(inc => {
            let delay = null, repeat = null, held = false, suppress = false;
            const stop = () => { clearTimeout(delay); clearInterval(repeat); delay = null; repeat = null; };
            const bump = amount => update(normalize(input.value) + amount);
            inc.addEventListener('pointerdown', e => {
                if (e.button !== 0)
                    return;
                stop();
                held = false;
                suppress = false;
                delay = setTimeout(() => { held = true; suppress = true; bump(1); repeat = setInterval(() => bump(1), 100); }, 350);
            });
            for (const event of ['pointerup', 'pointercancel', 'pointerleave'])
                inc.addEventListener(event, stop);
            inc.addEventListener('click', e => {
                if (suppress) {
                    e.preventDefault();
                    suppress = false;
                    return;
                }
                bump(Number(inc.dataset.amount));
            });
            inc.addEventListener('blur', stop);
        });
    });
}

function bindRefining() {
    const update = () => {
        let a = read('refineqty'), b = Math.min(100, read('refineq'));
        $('refineout').innerHTML = unit(`${f(a * b / 100, 3)} m³ refined material · ${f(fee(a * b / 100), 3)}c refining fee`);
        for (let id of ['refineqty', 'refineq'])
            saved.calcs[id] = $(id).value;
        save();
    };
    ['refineqty', 'refineq'].forEach(id => $(id).addEventListener('input', update));
    update();
}

// Skills follow the in-game profile.
const profileSkills = {
    Miner: 'Extract ore from asteroids. Mining lasers require level 10 for T2, 20 for T3 and 30 for T4.',
    Refiner: 'Refine raw materials at a station.',
    Printer: 'Print components at a station.',
    Fabricator: 'Fabricate equipment at a station.',
    Builder: 'Supply construction projects.',
    'Ship Constructor': 'Complete hulls, deployables, blueprint jobs and ship scrapping at a Shipyard.',
    Trader: 'Trade goods on the market.',
    'Drone Operator': 'Gain one active hauling drone slot every ten levels.',
    Captain: 'Unlock tier 2 ships at level 10, tier 3 at level 20 and tier 4 at level 30.',
    Explorer: 'Discover new coordinates.',
    'Long Distance Traveler': 'Gain five Silver Coin wallet spaces every ten levels.',
};

let profilePage = 'Skills';
let draftRanks = {};
const rankCost = value => value * (value + 1) / 2;
const xpThresholds = [0, 0];
let points = 0;
while (xpThresholds.at(-1) <= Number.MAX_SAFE_INTEGER) {
    const level = xpThresholds.length - 1;
    points += Math.floor(level + 300 * 2 ** (level / 7));
    xpThresholds.push(Math.round(Math.floor(points / 4) * (100 / 83)));
}

function skillProgress(name) {
    // Older profiles stored only the level. Start them at its XP threshold.
    const oldLevel = Math.min(xpThresholds.length - 2, Math.max(1, Math.floor(skill(name))));
    const xp = window.profile.skillXp?.[name] ?? xpThresholds[oldLevel];
    const level = xpThresholds.findIndex(threshold => threshold > xp) - 1;
    return { xp, level, earned: xp - xpThresholds[level], required: xpThresholds[level + 1] - xpThresholds[level] };
}

function profileBudget() {
    const skills = Object.keys(profileSkills).map(skillProgress);
    const earned = skills.reduce((sum, skill) => sum + skill.level - 1, 0);
    const spent = D.talent_definitions.reduce((sum, [name]) => sum + rankCost(rank(name)), 0);
    const planned = Object.entries(draftRanks).reduce((sum, [name, value]) =>
        sum + rankCost(value) - rankCost(rank(name)), 0);
    return { earned, spent, planned, available: earned - spent - planned,
        totalXp: skills.reduce((sum, skill) => sum + skill.xp, 0) };
}

function skillRows(budget) {
    const matches = name => (name + ' ' + profileSkills[name]).toLowerCase().includes($('search').value.toLowerCase());
    return `<div class="profile-stat">Total XP <strong>${budget.totalXp.toLocaleString()}</strong></div>
        <div class="profile-stat">Character level <strong>${budget.earned + 1}</strong></div>
        <h3>Skills</h3>` + Object.keys(profileSkills).filter(matches).map(name => {
        const { level, xp, earned, required } = skillProgress(name);
        return `<div class="wiki-skill" title="${esc(profileSkills[name])}">
            <div class="profile-stat"><strong>${esc(name)}</strong><div class="skill-values">
            <label>Level <input type="number" aria-label="${esc(name)} level" min="1" max="${xpThresholds.length - 2}" value="${level}" data-level="${esc(name)}"></label>
            <label>Total XP <input type="number" aria-label="${esc(name)} total XP" min="0" step="1" max="${Number.MAX_SAFE_INTEGER}" value="${xp}" data-xp="${esc(name)}"></label>
            <span>${earned.toLocaleString()} / ${required.toLocaleString()} XP</span></div></div>
            <progress aria-label="${esc(name)} progress to next level" value="${earned}" max="${required}"></progress>
            </div>`;
    }).join('');
}

function talentBenefit(def, value) {
    const [, , per, unit, compounded] = def;
    const amount = def[0] === 'Scrap Handler' ? Math.min(value, 45) : compounded ? 100 * ((1 - per / 100) ** value - 1) : value * per;
    const suffix = { percent: '%', m3: ' m³', coins: ' capacity', slots: ' slots', orders: ' orders' }[unit];
    return (amount < 0 ? '' : '+') + Number(amount.toFixed(2)) + suffix;
}

function talentRows(budget) {
    const definitions = new Map(D.talent_definitions.map(def => [def[0], def]));
    const groups = Object.entries(D.talent_groups).map(([group, names]) => {
        const rows = names.filter(name => (group + ' ' + definitions.get(name).slice(0, 2).join(' ')).toLowerCase().includes($('search').value.toLowerCase())).map(name => {
            const def = definitions.get(name), current = rank(name), target = draftRanks[name] ?? current;
            const changed = current !== target;
            const previous = changed ? `<span class="muted">${talentBenefit(def, current)} (rank ${current}) → </span>` : '';
            return `<article class="wiki-talent" data-planned="${changed}"><div class="talent-heading">
                <strong>${esc(name)}</strong><span>${previous}${talentBenefit(def, target)} (rank ${target})</span>
                <div class="rank-actions"><button type="button" data-minus="${esc(name)}" aria-label="Undo planned rank for ${esc(name)}" ${changed ? '' : 'disabled'}>−</button>
                <button type="button" data-plus="${esc(name)}" aria-label="Increase ${esc(name)} rank" ${budget.available >= target + 1 ? '' : 'disabled'}>+</button>
                <small>${target + 1} TP</small></div></div>
                <div class="small muted">${esc(def[1])} · ${talentBenefit(def, 1)} per rank${def[4] ? ' compounded' : ''}</div></article>`;
        });
        return rows.length ? `<section class="talent-group"><h3>${esc(group)}</h3>${rows.join('')}</section>` : '';
    });
    return `<div class="profile-stat"><strong>Available Talent Points: ${budget.available}</strong>
        <button class="action" id="apply-ranks" ${budget.planned && budget.available >= 0 ? '' : 'disabled'}>Apply (${budget.planned} TP)</button></div>
        <p class="small muted">${budget.earned} earned · ${budget.spent} spent · ${budget.planned} planned. Each skill level above one earns a Talent Point.</p>` + groups.join('');
}

function profileUI() {
    const budget = profileBudget();
    const tabs = ['Skills', 'Talents'].map(name => `<button class="action" data-profile-page="${name}" aria-pressed="${name === profilePage}">${name}</button>`).join('');
    return panel('Skills & Talents', `<div class="profile-tabs" role="group" aria-label="Profile pages">${tabs}</div>
        ${profilePage === 'Skills' ? skillRows(budget) : talentRows(budget)}
        <label class="field" for="skills-export">Skills export from your game profile</label>
        <textarea id="skills-export" rows="3" placeholder="Paste skills and talents JSON"></textarea>
        <button type="button" class="action" id="import-skills">Import skills and talents</button>
        <span id="import-status" role="status"></span>
        <p><button class="action" id="reset">Reset profile to baseline</button></p>`);
}

function readSkillsExport(text) {
    const data = JSON.parse(text);
    if (data?.version !== 1) throw Error('Unsupported skills export.');
    function values(input, names) {
        if (!input || typeof input !== 'object' || Array.isArray(input) ||
            Object.keys(input).length !== names.length ||
            !names.every(name => Object.hasOwn(input, name) && Number.isSafeInteger(input[name]) && input[name] >= 0))
            throw Error('Incomplete or invalid skills export.');
        return Object.fromEntries(names.map(name => [name, input[name]]));
    }
    const skillXp = values(data.skills, Object.keys(profileSkills));
    const talents = values(data.talents, D.talent_definitions.map(([name]) => name));
    const skills = Object.fromEntries(Object.entries(skillXp).map(([name, xp]) =>
        [name, xpThresholds.findIndex(threshold => threshold > xp) - 1]));
    return { skills, skillXp, talents };
}

function bindProfile() {
    $('import-skills').onclick = () => {
        let imported;
        try {
            imported = readSkillsExport($('skills-export').value);
        } catch {
            $('import-status').textContent = 'Paste a complete skills export from your game profile.';
            return;
        }
        window.profile = imported;
        draftRanks = {};
        save();
        render();
        $('import-status').textContent = 'Skills and talents imported.';
        $('import-skills').focus();
    };
    document.querySelectorAll('[data-profile-page]').forEach(button => button.onclick = () => {
        profilePage = button.dataset.profilePage;
        $('search').value = '';
        render();
        document.querySelector('[data-profile-page][aria-pressed="true"]').focus();
    });
    document.querySelectorAll('[data-level], [data-xp]').forEach(input => input.onchange = () => {
        const value = input.valueAsNumber;
        if (!Number.isSafeInteger(value) || !input.validity.valid) { render(); return; }
        const name = input.dataset.level ?? input.dataset.xp;
        window.profile.skillXp ??= {};
        window.profile.skillXp[name] = input.dataset.level ? xpThresholds[value] : value;
        window.profile.skills[name] = skillProgress(name).level;
        save();
        render();
    });
    document.querySelectorAll('[data-plus], [data-minus]').forEach(button => button.onclick = () => {
        const name = button.dataset.plus ?? button.dataset.minus;
        const target = (draftRanks[name] ?? rank(name)) + (button.dataset.plus ? 1 : -1);
        if (target === rank(name)) delete draftRanks[name];
        else draftRanks[name] = target;
        render();
    });
    if ($('apply-ranks')) $('apply-ranks').onclick = () => {
        const budget = profileBudget();
        if (!budget.planned || budget.available < 0) return;
        Object.assign(window.profile.talents, draftRanks);
        draftRanks = {};
        save();
        render();
    };
    $('reset').onclick = () => {
        window.profile = structuredClone(D.character_defaults);
        draftRanks = {};
        save();
        render();
    };
}

/** Build the Overview section. */
function renderOverviewPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Overview')
        s = panel('Overview', `<p>Explore the Orefarer 0.8.10 catalogue. See Patch Notes for recent mechanics and verification gaps.</p><p>Adjust your <a href="#skills" data-goto="Skills & Talents">skills and talents</a> to personalize costs, production times and unlocks.</p><div class="reset-tools"><button class="action" data-reset="all">Reset all skills, talents and calculators</button></div><div class="wiki-guide"><img src="data:image/png;base64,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" alt="In-game menu with question mark at the top" width="139" height="293"><div><h3>In-game Wiki &amp; Guides</h3><p>Orefarer now has an in-game wiki with guides and reference information. Click the question mark in the lower-left part of your game screen to access it.</p><p>You can reference wiki entries in chat using <code>#</code>. For example, <code>#Refined_iron</code> opens the wiki page for Refined Iron.</p></div></div><div class="overview-bottom"><h3>Recipes and reference data</h3><p>${D.resources.length} raw resources · ${D.printing.length} printing recipes · ${D.fabrication_recipes.length} fabrication recipes · ${D.mining_lasers.length} mining laser configurations · ${D.ships.length} shipyard models · ${D.blueprints.length} matching blueprints.</p><p>Resources and refined materials use m³, printed and fabricated products use items, and prices use credits (c).</p></div>`);
    return s;
}

/** Build the Resources & Refining section. */
function renderResourcesRefiningPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Resources & Refining')
        s = panel('Resources', table(['Raw ore'], D.resources.filter(x => x.toLowerCase().includes(q)).sort((a, b) => oreOrder(a) - oreOrder(b)).map(x => [x]))) + panel('Veyran alloy mining', '<p>Fit the matching Veyran laser and select an asteroid with both deposits. The percentages below show how much of each deposit the laser consumes and the deposit qualities that give perfect alloy. Subtract each deposit’s distance from its target, in percentage points, from 100%. For Steel, 80% Iron and 25% Carbon give 59% quality (100 − 18 − 23). Refine the unrefined alloy at a Veyra station or a player station with a Veyra Alloy Refinery.</p>' + table(['Alloy', 'Primary deposit', 'Secondary deposit', 'Mining / Refining level'], D.alloys.filter(a => [a.name, a.primary, a.secondary].join(' ').toLowerCase().includes(q)).map(a => [a.name, a.primary + ' ' + Math.round(a.share * 100) + '%', a.secondary + ' ' + Math.round((1 - a.share) * 100) + '%', a.level]))) + panel('Refined products', D.resources.filter(x => x.toLowerCase().includes(q)).sort((a, b) => oreOrder(a) - oreOrder(b)).map(x => `<div class="recipe"><strong>${esc(x === 'Ice' ? 'Water' : x)}</strong> ${cartButton('refined', x === 'Ice' ? 'Water' : x)}</div>`).join('') + [...new Set([...Object.keys(D.refining.products), ...D.alloys.map(a => a.name)])].filter(x => x.toLowerCase().includes(q)).map(x => `<div class="recipe"><strong>${esc(x)}</strong> ${cartButton('refined', x)}</div>`).join('')) + panel('Refining and ore quality', `<p><b>Ore quality (%)</b> is the portion of mined ore that becomes refined material. A 15% quality ore yields 0.15 m³ refined for each 1 m³ raw ore.</p><p class="formula">Refined m³ = Raw ore m³ × (Quality % ÷ 100)</p><p>Example: 100 m³ Iron ore at 15% quality → <b>15 m³ Refined Iron</b>.</p><div class="fields"><label>Raw ore (m³)<input type="number" id="refineqty" min="0" step="any" value="${stored('refineqty', '100')}"></label><label>Ore quality (%)<input type="number" id="refineq" min="0" max="100" step="any" value="${stored('refineq', '15')}"></label></div><div class="result" id="refineout"></div><p>Base refining fee: approximately <b>1c per m³ of refined output</b>. Your talent-adjusted fee: <b>${f(fee(1))}c/m³</b>.</p>${resetButton('refining')}<div class="refine-steps">${[['Ice → Water', 'Ice purity determines Water output. Example: 100 m³ Ice at 85% purity produces 85 m³ Water.'], ['Liquid Hydrogen', '5 m³ Water produces 1 m³ Liquid Hydrogen.'], ['Methane', '1.90 m³ Water and 0.29 m³ Carbon produce 2 m³ Methane.'], ['Steel', '1 m³ Refined Iron + 0.2 m³ Refined Carbon produces 0.4 m³ Steel.'], ['Titanium Steel', '1 m³ Refined Iron + 0.3 m³ Refined Carbon + 0.3 m³ Refined Titanium produces 0.4 m³ Titanium Steel.']].map(([a, b]) => `<div class="refine-step"><strong>${a}</strong><p>${b}</p></div>`).join('')}</div>`);
    if (s) {
        const doc = document.createElement('div'); doc.innerHTML = s;
        const order = ['Resources','Refining and ore quality','Veyran alloy mining','Refined products'];
        s = [...doc.children].sort((a,b)=>order.indexOf(a.querySelector('h2').textContent)-order.indexOf(b.querySelector('h2').textContent)).map(x=>x.outerHTML).join('');
    }
    return s;
}

/** Build the Printing section. */
function renderPrintingPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Printing') {
        let arr = filtered(D.printing).slice().sort(sortName);
        s = panel('Printing recipes', `${expandControls()}${arr.map(x => itemDetails(esc(x.name) + ` · ${f(x.base_fee_c)}c base fee`, `${table(['Refined input', 'm³ required'], Object.entries(x.inputs_m3).sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => [k, f(v, 0)]))}${recipeRestrictions(x)}<p>Base print time: ${time(x.base_seconds)} · With talents: ${time(duration(x.base_seconds, 'Printer'))}</p><p>Base fee: ${f(x.base_fee_c)}c · With talents: ${f(fee(x.base_fee_c))}c</p>${cartButton('printed', x.name)}`)).join('')}`);
    }
    return s;
}

/** Build the Mining Lasers section. */
function renderMiningLasersPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Mining Lasers') {
        let arr = filtered(D.mining_lasers).slice().sort((a, b) => oreOrder(a.ore) - oreOrder(b.ore) || a.tier - b.tier || ({ Standard: 0, fuel: 1, nuclear: 2 }[a.variant] - { Standard: 0, fuel: 1, nuclear: 2 }[b.variant]));
        s = panel('Mining lasers', `${expandControls()}${arr.map(x => itemDetails(esc(x.name) + ` · ${f(x.mining_rate_m3_s, 3)} m³/s`, `${recipeRestrictions(x)}<p>${esc(x.description)}</p><h3>Fabrication inputs</h3>${table(['Component', 'Quantity'], Object.entries(x.inputs_items))}${table(['Specification', 'Value'], [['Tier', `T${x.tier}`], ['Targets', x.targets.join(' or ')], ['Mining rate', `${f(x.mining_rate_m3_s, 3)} m³/s`], ['Fuel consumption', x.fuel_cartridge_pct_per_min ? `${f(x.fuel_cartridge_pct_per_min)}% cartridge/min` : 'None'], ['Baseline fabrication fee', `${f(x.base_fee_c)}c`], ['Talent-adjusted fee', `${f(fee(x.base_fee_c))}c`], ['Baseline fabrication time', time(x.base_seconds)], ['Talent-adjusted fabrication time', time(duration(x.base_seconds, 'Fabricator'))]])}${cartButton('laser', x.name)}`)).join('')}`);
    }
    return s;
}

/** Build the Engines section. */
function renderEnginesPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Engines') {
        let arr = filtered(D.engines).slice().sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));
        s = panel('Engines', `${expandControls()}${arr.map(x => itemDetails(esc(x.name) + ` · ${f(x.seconds_per_distance, 3)}s/distance`, `${recipeRestrictions(x)}<p>${esc(x.description)}</p><h3>Fabrication inputs</h3>${table(['Component', 'Quantity'], Object.entries(x.inputs_items || {}).sort((a, b) => a[0].localeCompare(b[0])))}${table(['Specification', 'Value'], [['Travel time', `${f(x.seconds_per_distance, 3)}s/distance`], ['Fuel required', x.cartridge || 'No'], ['Unfueled travel time', x.cartridge_pct_per_distance ? `${f(x.unfueled_seconds_per_distance, 3)}s/distance` : 'Not applicable'], ['Fuel consumption', x.cartridge_pct_per_distance ? `${f(x.cartridge_pct_per_distance, 3)}% per distance` : 'None'], ['Base fabrication fee', `${f(x.base_fee_c)}c`], ['Talent-adjusted fee', `${f(fee(x.base_fee_c))}c`], ['Baseline fabrication time', time(x.base_seconds)], ['Talent-adjusted fabrication time', time(duration(x.base_seconds, 'Fabricator'))]])}${cartButton('fabricated', x.name)}`)).join('')}${info('Powered engines use their matching cartridge and slow down when it runs out.')}`);
    }
    return s;
}

/** Build the Other Fabrication section. */
function renderOtherFabricationPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Other Fabrication') {
        let groups = [...new Set(D.fabrication_recipes.map(r => r.category))].filter(g => !['Mining lasers', 'Engines'].includes(g));
        s = groups.map(group => {
            let arr = filtered(D.fabrication_recipes.filter(x => x.category === group)).sort(sortName);
            if (!arr.length)
                return '';
            return panel(group, `${expandControls()}${arr.map(x => itemDetails(`${esc(x.name)} · ${f(x.base_fee_c)}c base fee`, `${recipeRestrictions(x)}<p>${esc(x.description)}</p>${table(['Component or equipment', 'Items needed'], Object.entries(x.inputs_items).sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => [k, v]))}<p>Base fee: ${f(x.base_fee_c)}c · With talents: ${f(fee(x.base_fee_c))}c</p><p>Base time: ${time(x.base_seconds)} · With talents: ${time(duration(x.base_seconds, 'Fabricator'))}</p>${cartButton('fabricated', x.name)}`)).join('')}`);
        }).join('') + panel('Event items', filtered(D.reference_items).map(item => itemDetails(esc(item.name), esc(item.description))).join(''));
    }
    return s;
}

/** Build the Ships section. */
function renderShipsPage() {
    if (active !== 'Ships') return '';
    const query = $('search').value.trim().toLowerCase();
    const cards = D.ships.map(model => {
        const variants = D.blueprints.filter(b => b.model === model.name &&
            [b.craft, b.name, b.faction, model.category].some(v => v?.toLowerCase().includes(query)));
        if (!variants.length) return '';
        return itemDetails(esc(model.name), `<p>${esc(model.category)} · Tier ${model.tier} · ${time(duration(model.construction_hours * 3600, 'Shipwright'))} construction</p>
            <p>${esc(model.description)}</p>${model.category === 'Deployables' ? '' : table(['Fitting', 'Base specification'], [
                ['Cargo', model.cargo_slots + ' × ' + model.slot_depth_m3 + ' m³'],
                ['Hull travel time multiplier', model.travel_multiplier + '×'],
                ['Drive', model.integrated_drive ? model.integrated_drive + ' s/distance' : 'Removable engine'],
                ['Laser mounts / drone bays / utility slots', [model.mining_mounts, model.drone_bays, model.utility_slots].join(' / ')],
                ['Cartridges per fuel slot', model.cartridge_capacity]])}
            <label class="field">Variant
                <select data-ship-model="${esc(model.name)}" aria-label="Variant for ${esc(model.name)}">
                    ${variants.map(b => `<option value="${esc(b.craft)}">${esc(b.craft)}</option>`).join('')}
                </select>
            </label>
            <div class="ship-build">${shipBuildDetails(model, variants[0])}</div>`);
    }).join('');
    return cards ? panel('Ships', expandControls() + cards) : '';
}

function shipBuildDetails(model, blueprint) {
    return `<h3>Construction inputs</h3>${table(['Material or component', 'Quantity'], [
        ...Object.entries(model.construction_materials_m3).map(([name, volume]) => [name, volume + ' m³']),
        ...Object.entries(model.construction_items),
        [blueprint.name, 1],
    ])}<h3>${esc(blueprint.name)}</h3>${blueprintDetails(blueprint)}`;
}

function bindShipVariants() {
    document.querySelectorAll('[data-ship-model]').forEach(select => {
        select.onchange = () => {
            const model = D.ships.find(m => m.name === select.dataset.shipModel);
            const blueprint = D.blueprints.find(b => b.model === model.name && b.craft === select.value);
            const build = select.closest('.recipe-body').querySelector('.ship-build');
            build.innerHTML = unit(shipBuildDetails(model, blueprint));
            bindCartControls(build);
        };
    });
}

function recipeRestrictions(recipe) {
    return [recipe.faction && (recipe.faction + ' stations'), recipe.requiredLevel > 1 &&
        (recipe.requiredSkill + ' level ' + recipe.requiredLevel)].filter(Boolean)
        .map(value => '<p>' + esc(value) + '</p>').join('');
}

function blueprintDetails(b) {
    const rows = Object.entries(b.requirements);
    const upgrade = b.upgrade;
    return `<p>${esc(b.faction || 'Any eligible')} Shipyard · ${b.npcPrice ? 'NPC blueprint price ' + f(b.npcPrice) + 'c' : 'Player market or shipyard production'}</p>
        <p>${b.method === 'Copy' ? 'Copy a parked ' + esc(b.model) + '. Redeem the blueprint to release the source.' : 'Specialize the input blueprint. The yard consumes it with the materials below.'}
        ${f(b.fee)}c · ${time(duration(b.seconds, 'Blueprint Engineer'))}</p>
        ${rows.length ? table(['Blueprint production input', 'Quantity'], rows) : ''}
        ${upgrade ? '<p>Next-tier research from ' + esc(upgrade.source) + ' uses ' + upgrade.count + ' × ' + esc(upgrade.item) + ' and ' + f(upgrade.fee) + 'c.</p>' : ''}
        ${b.specialization && b.depth ? '<p>Cargo per slot ' + b.depth + ' m³.</p>' : ''}
        ${b.description ? '<p>' + esc(b.description) + '</p>' : ''}
        ${b.fixedLaser ? '<p>Permanent ' + esc(b.fixedLaser.name) + ' · ' + f(b.fixedLaser.rate, 4) + ' m³/s</p>' : ''}
        ${cartButton('ship', b.craft)}`;
}

/** Build the Stations & Projects section. */
function renderStationsProjectsPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Stations & Projects')
        s =
            panel(
                "Recorded station locations",
                "<p>Station directory recorded from in-game screenshots on December 7, 2026 (26 stations). Services may change as players complete projects. Storage-only indicates no production or other services shown in the station list.</p><p>Newly constructed stations inherit the faction of the closest HQ (Directorate HQ or Veyra HQ). Swarmkeepers can only be built at a full Veyran station; Pioneers can only be built at a Directorate station.</p><p><strong>Specialty Refining Outposts:</strong> Outposts named for a resource can refine only that resource, at twice the normal refining speed (half the normal processing time).</p>" +
                    table(
                        ["Station", "Coordinates", "Facilities"],
                        filtered(D.stations).map((x) => [x.name, x.coordinates.join(", "), x.refining_specialty ? `Refining: ${x.refining_specialty} only (2× speed)` : (x.facilities.join(", ") || "Storage only")]),
                    ),
            ) +
            panel(
                "How community projects work",
                `<p>Players cannot cancel an active community project. Community projects allow players to deliver the goods specified by each project. Station maintenance uses whole fabricated modules, and Slingshot construction uses printed components. The game pays the displayed reward immediately when a contribution is made.</p><h3>Example: Add two refining lanes</h3><p>This is an <b>illustrative project</b>, not a current project listing. Imagine a station has a project requiring 100 m³ refined Iron and 50 m³ refined Copper. Completing it would add two shared refining lanes, letting two additional refining orders process at the same time.</p><p>If the project offers 12c per m³ of Iron, contributing 10 m³ Iron would immediately pay <b>120c</b> and advance the project's progress by 10 m³.</p><p>Ordinary projects expire after seven days without a contribution. Equipment maintenance and Slingshot construction remain open until completion or administrative closure.</p>${info("The example amounts and reward rate are hypothetical. Always check the current in-game project for requirements, rates, location, and status.")}`,
            ) +
            panel(
                "Station operations",
                `<p>At faction stations, inventory is private to each player. Refining, printing, and fabrication have private and shared production lanes. A player can rent one extra private lane per facility at a station for 5,000 credits for 24 hours. Canceling a queued order refunds its processing fee; canceling an active order does not.</p><p>Stations are permanent. The map is a two-dimensional coordinate grid centered on Directorate HQ at (0, 0). Discovered spaces refresh after 24 hours unless active asteroid mining pauses expiration.</p>`,
            );
    return s;
}

/** Build the Skills & Talents section. */
function renderSkillsTalentsPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Skills & Talents')
        s = profileUI();
    return s;
}

/** Build the Calculators section. */
function renderCalculatorsPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Calculators')
        s = calcUI() + panel('Crafting planner / shopping cart', `<p>Add refined materials, printed components, fabricated equipment or ships from their catalog pages, then view the complete ingredient breakdown.</p><button class="action" data-goto="Shopping Cart">Open shopping cart (${Object.values(saved.cart || {}).reduce((s, x) => s + x.qty, 0)} items)</button>`);
    return s;
}

/** Build the Shopping Cart section. */
function renderShoppingCartPage() {
    let s = '';
    let q = $('search').value.toLowerCase();
    if (active === 'Shopping Cart')
        s = cartUI();
    return s;
}

function addPageContents() {
    const root = $('content');
    const headings = [...root.querySelectorAll('.panel > h2')];
    if (!headings.length) return;
    const links = headings.map((h,i)=>{
        h.parentElement.id = 'section-'+i;
        return `<tr><td><a href="#section-${i}">${esc(h.textContent)}</a></td></tr>`;
    });
    root.insertAdjacentHTML('afterbegin', `<div class="page-contents"><strong>On this page</strong><table>${links.join('')}</table></div>`);
}
function legacyPage() {
    return panel('Legacy ships', '<p>Veinseeker I, II and III are discontinued. Existing ships remain in the game; new ones cannot be crafted.</p>') + panel('Legacy station equipment', '<p>Claim Anchor and the original deployable Radar are removed from crafting. Mobile Radar and Asteroid Survey Radar utility equipment were unlocked upon completion of the Strange Relic event. Release 0.8 introduced the reworked deployable radar. Mobile Radar, Asteroid Survey Radar and Radar Assembly are current recipes, not the original Radar.</p>');
}

/** Archive previous major release banners at the bottom of Overview. */
function insertPreviousReleases() {
    $('content').insertAdjacentHTML('beforeend', `<details class="previous-releases"><summary>Previous Major Releases</summary><figure class="overview-artwork">
        <img src="overview-art.webp" width="1536" height="1024" alt="Orefarer Tools Release 0.8 overview: recipe browsing, blueprints, skill planning, in-game wiki and calculator updates.">
        <figcaption>Release 0.8 overview artwork. Equipment speed penalties apply to engines and mining lasers; drone bays are not included in the announced penalty. See the live calculators for current mechanics.</figcaption>
    </figure></details>`);
}

function patchPage(){return panel('0.8.10 — December 16, 2026', `<p>Personal printing and fabrication projects: pay batch fee and reserve a lane, deliver ingredients from cargo or storage or by Boomerang; excess returns. Final delivery queues batch. Cancel before processing for goods and fee refund.</p><p>Porters: load ore first, select a compatible refinery and Deliver to → Refinery; fee shown before launch; entire load becomes one job. Accessible player refineries supported.</p><p>Personal stations: remote facilities and inventory, adjustable rented slots where allowed, refining queue and stability fixes.</p>`)+panel('0.8.9 — December 14, 2026', `<p>Broken Ship repairs spawn twice daily, 5–15 tiles from a station; activate when discovered and expire after six hours. Each player has their own delivery limit for refined and printed goods.</p><p>Station refueling: maximum 50 m³ Uranium per player. A 350 m³ project needs at least seven contributors.</p><p>Daily tasks: all ten earn two Silver Coins; three consecutive days earn four bonus coins; seven-day streak earns ten additional coins. Two rerolls daily from the entire pool; asteroid age discovery removed.</p><p>Mining levels: T2 10, T3 20, T4 30. Veyran Steel and Titanium Steel ratios changed to match conventional refinery recipes. Exact Titanium Steel two-deposit ratio is unverified. Tiered component recipes show tier, material percentage and skill lock.</p>`)+panel('0.8.8–0.8.5', `<p>0.8.8: blocking/reporting, alloy daily task fixes, UI scale 70–120%, mobile map and Android preparation.</p><p>0.8.7: T4 Station Design Packages 15 minutes; fueled engine packages 30 seconds per m³; deployable refinery, alloy refinery, storage and radar require 100 packages.</p><p>0.8.6: production inputs support formulas; printing/fabrication quantity capped at 100; mobile and map improvements.</p><p>0.8.5: Christmas event ends December 26 UTC; Pro subscription; deployable station design packages; NPC global market orders; 1% nonrefundable listing fee and 1% transaction fee.</p>`)+panel('Verification notes', '<p>Patch notes are developer-provided. Existing catalogue is based on the earlier 0.8 dataset; unlisted recipe changes are not independently verified. New package fees are estimates; Titanium Steel mined ratio needs confirmation.</p>');}
