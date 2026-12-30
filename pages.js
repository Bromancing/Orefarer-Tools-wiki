/* Orefarer Wiki v13  -  pages.js */
function render() {
    let s = '';
    s += renderOverviewPage();
    s += updatePages();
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
    if(active === PROF_PAGE) s += profitPage();
    s += renderShoppingCartPage();
    $('content').innerHTML = unit(s || '<p>No matching entries.</p>');
    addPageContents();
    if (active === 'Overview') insertPreviousReleases();
    wikiDecorate();
    if (active === 'Skills & Talents')
        bindProfile();
    if (active === 'Calculators')
        { bindCalcs(); }
    if(active === PROF_PAGE) bindProfit();
    if (active === 'Resources & Refining')
        bindRefining();
    bindNewOptimizer();
    bindUpdatePages();
    bindCartControls($('content'));
    bindRecipeBrowser();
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
            ['recipe', 'materialcost', 'listing','printQty','printingPriceMode','printSpecialty','printFamily','printLocalOre','printOreQuality',...Object.keys(saved.calcs).filter(k=>k.startsWith('materialPrice:'))].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
        else if (b.dataset.reset === 'travel') {
            ['x1', 'y1', 'x2', 'y2', 'travelDistance', 'travelDistanceMode', 'travelengine', 'travelHull', 'travelFuel', 'expansions', 'tanks', 'travelTier','travelMode','engineTuning','engineTuneRemaining','slingshotBase','slingshotBoost','slingshotQueue'].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
        else if (b.dataset.reset === 'drone') {
            ['laser', 'minedore', 'drone', 'dronen', 'shipcargo', 'droneDistance', 'droneTier','fleet','bayCapacity','miningPurity','miningHull','miningBay','miningExpansions','laserTuning','laserTuneRemaining','purifierTier','miningTools','miningHours','initialCargo','miningSpecialized'].forEach(k => delete saved.calcs[k]);
            save();
            render();
        }
    });
    document.querySelectorAll('[data-expand]').forEach(b => b.onclick = () => { let area = b.closest('.panel'); area.querySelectorAll('details.recipe').forEach(d => d.open = b.dataset.expand === 'all'); });
    document.querySelectorAll('[data-goto]').forEach(a => { if(a.tagName==='A')a.href=wikiHref(a.dataset.goto); a.onclick = e => { if(a.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return; e.preventDefault(); wikiNavigate(a.dataset.goto); }; });
}

function bindCartControls(root) {
    root.querySelectorAll('.cart-control').forEach(control => {
        let input = control.querySelector('.catalog-qty'), button = control.querySelector('.add-cart'), status = control.querySelector('.cart-status'), kind = button.dataset.cartKind, name = button.dataset.cartName, key = cartKey(kind, name);
        const normalize = x => kind === 'refined' ? Math.round(n(x)*100)/100 : Math.floor(n(x));
        if(kind === 'refined') input.step='0.01';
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
    const data=JSON.parse(text);
    if(data?.version!==1)throw Error('Unsupported skills export.');
    const names=Object.keys(profileSkills),talentNames=D.talent_definitions.map(x=>x[0]);
    if(!data.skills||!data.talents||typeof data.skills!=='object'||typeof data.talents!=='object')throw Error('Missing skills or talents.');
    const check=x=>Number.isSafeInteger(x)&&x>=0;
    if(!names.every(name=>check(data.skills[name])))throw Error('Incomplete skills export.');
    if(!Object.values(data.talents).every(check))throw Error('Invalid talent rank.');
    const skillXp=Object.fromEntries(names.map(name=>[name,data.skills[name]]));
    const talents=Object.fromEntries(talentNames.map(name=>[name,data.talents[name]??0]));
    const skills=Object.fromEntries(names.map(name=>[name,Math.max(1,xpThresholds.findIndex(t=>t>skillXp[name])-1)]));
    const archivedTalents=Object.fromEntries(Object.entries(data.talents).filter(([name])=>!talentNames.includes(name)));
    return {skills,skillXp,talents,archivedTalents};
}

function bindProfile() {
    $('import-skills').onclick = () => {
        let imported;
        try {
            imported = readSkillsExport($('skills-export').value);
        } catch {
            $('import-status').textContent = 'Paste a valid version 1 game skills export. All 11 skills must be present; missing new talents default to zero.';
            return;
        }
        window.profile = imported;
        draftRanks = {};
        save();
        render();
        $('import-status').textContent = 'Skills and talents imported. Unrecognized legacy talents are preserved in the settings export, not applied.';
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

function recipeRestrictions(recipe) {
    return [recipe.faction && (recipe.faction + ' stations'), recipe.requiredLevel > 1 &&
        (recipe.requiredSkill + ' level ' + recipe.requiredLevel)].filter(Boolean)
        .map(value => '<p>' + esc(value) + '</p>').join('');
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
        s = panel('Market & project planning', '<p>Compare buying, refining and crafting costs against market sales or project rewards.</p><button class="action" data-goto="Market &amp; Project Profitability">Open profitability calculator</button>') + calcUI() + panel('Crafting planner / shopping cart', `<p>Add refined materials, printed components, fabricated equipment or ships from their catalog pages, then view the complete ingredient breakdown.</p><button class="action" data-goto="Shopping Cart">Open shopping cart (${Object.values(saved.cart || {}).reduce((s, x) => s + x.qty, 0)} items)</button>`);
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
        return `<tr><td><a href="${esc(wikiHref(active,h.textContent))}" data-wiki-section="${esc(wikiEntrySlug(active,h.textContent))}">${esc(h.textContent)}</a></td></tr>`;
    });
    root.insertAdjacentHTML('afterbegin', `<div class="page-contents"><strong>On this page</strong><table>${links.join('')}</table></div>`);
    root.querySelectorAll('[data-wiki-section]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();wikiNavigate(active,a.dataset.wikiSection);});
}
/** Archive previous major release banners at the bottom of Overview. */
function insertPreviousReleases() {
    $('content').insertAdjacentHTML('beforeend', `<details class="previous-releases"><summary>Previous Major Releases</summary><figure class="overview-artwork">
        <img src="overview-art.webp" width="1536" height="1024" alt="Orefarer Tools Release 0.8 overview: recipe browsing, blueprints, skill planning, in-game wiki and calculator updates.">
        <figcaption>Release 0.8 overview artwork. Historical artwork, not a current mechanics reference. Since 0.9.0, only lower-tier engines carry a tier speed penalty; lower-tier lasers do not.</figcaption>
    </figure></details>`);
}

