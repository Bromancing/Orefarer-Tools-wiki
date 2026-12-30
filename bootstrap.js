/* Initialize the static app and migrate settings without deleting old selections. */
function draw() {
    document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===active));
    const current=[...document.querySelectorAll('nav button')].find(x=>x.dataset.page===active);
    if(current){current.closest('details').open=true;current.setAttribute('aria-current','page');}
    document.querySelectorAll('nav button:not(.active)').forEach(x=>x.removeAttribute('aria-current'));
    render();
}
function migrateItemNames() {
    const migrationNeeded=saved.schemaVersion!=='2.10';
    if(migrationNeeded) {
        try {const old=localStorage.getItem(STORE);if(old&&!localStorage.getItem(STORE+'-before-2.10'))localStorage.setItem(STORE+'-before-2.10',old);}catch{}
    }
    saved.calcs=saved.calcs&&typeof saved.calcs==='object'?saved.calcs:{};
    saved.cart=saved.cart&&typeof saved.cart==='object'?saved.cart:{};
    const aliases={...D.item_aliases,'Fuel':'Liquid Hydrogen'};
    const move=(obj)=>{
        for(const [key,item] of Object.entries(obj)) {
            if(!item||typeof item!=='object')continue;
            const name=aliases[item.name]||item.name;
            if(name===item.name)continue;
            const target=cartKey(item.kind,name);
            obj[target]={...item,name,qty:n(obj[target]?.qty)+n(item.qty)};delete obj[key];
        }
    };
    move(saved.cart);
    for(const collection of ['cartInventory','cartChecked']) {
        const state=saved.calcs[collection];if(!state||typeof state!=='object')continue;
        for(const [key,value] of Object.entries(state)) {
            const [kind,name]=key.split('|'),renamed=aliases[name];if(!renamed)continue;
            const target=cartKey(kind,renamed);
            state[target]=collection==='cartInventory'?n(state[target])+n(value):!!(state[target]||value);
            delete state[key];
        }
    }
    for(const key of ['laser','recipe','travelengine'])if(aliases[saved.calcs[key]])saved.calcs[key]=aliases[saved.calcs[key]];
    if(migrationNeeded) {
        const selectedEngine=saved.calcs.travelengine;
        if(selectedEngine&&!D.engines.some(x=>x.name===selectedEngine)&&selectedEngine!=='Integrated drive') {
            saved.calcs.previousTravelEngine=selectedEngine;delete saved.calcs.travelengine;
        }
        saved.migration={from:saved.schemaVersion||'older version',to:'2.10',localBackupKey:STORE+'-before-2.10'};
    }
    const old=saved.profile&&typeof saved.profile==='object'?saved.profile:{};
    const defaults=JSON.parse(JSON.stringify(D.character_defaults));
    window.profile={...old,skills:{...defaults.skills,...old.skills},talents:{...defaults.talents},archivedTalents:{...old.archivedTalents}};
    for(const [name,value] of Object.entries(old.talents||{})) {
        if(Object.hasOwn(defaults.talents,name))window.profile.talents[name]=Math.floor(n(value));
        else window.profile.archivedTalents[name]=value;
    }
    for(const key of Object.keys(defaults.skills))window.profile.skills[key]=Math.max(1,Math.floor(n(window.profile.skills[key])));
    saved.schemaVersion='2.10';save();
}
function init(d) {
    D=d;migrateItemNames();
    const groups=[
        ['Start here',['Overview','Advice for New Players / FAQ'],true],
        ['Calculators & planning',['Calculators','Market & Project Profitability','Shopping Cart','Tuning & Crystals','Shipyard & Upgrades','Fabricator XP Planner'],true],
        ['Materials & production',['Resources & Refining','Printing','Equipment Upgrades'],false],
        ['Ships & equipment',['Ships','Blueprints','Engines','Mining Lasers','Drones','Drone Bays','Utility Equipment','Containers','Station Equipment'],false],
        ['World & progression',['Stations & Projects','Skills & Talents'],false],
        ['Talent Optimizers (experimental)',['Talent Optimizer','Mining & Drone Optimizer','Production Efficiency','Talent Allocation Planner'],false],
        ['Updates & archive',['Patch Notes','Legacy Content'],false]
    ];
    const labels={'Talent Optimizer':'Travel Optimizer'};
    $('nav').innerHTML=groups.map(([name,pages,open])=>`<details class="nav-group" ${open?'open':''}><summary>${esc(name)}</summary>${pages.map(x=>`<button class="subnav" data-page="${esc(x)}">${esc(labels[x]||x)}</button>`).join('')}</details>`).join('');
    $('nav').onclick=e=>{const p=e.target.dataset.page;if(p){active=p;$('search').value='';draw();}};
    $('search').oninput=render;draw();
}
if(window.OREFARER_DATA)init(window.OREFARER_DATA);
else fetch('data.json').then(r=>{if(!r.ok)throw Error('Data unavailable');return r.json();}).then(init).catch(()=>{$('content').innerHTML='<section class="panel"><h2>Could not load database</h2><p>Use the supplied standalone HTML or keep data.js beside index.html.</p></section>';});
