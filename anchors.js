/* Stable, shareable wiki routes. No server routing or query-string state. */
const wikiPageSlugs = Object.fromEntries(sections.map(page=>[page,({
    'Advice for New Players / FAQ':'faq','Resources & Refining':'resources',
    'Market & Project Profitability':'profitability','Talent Optimizer':'travel-optimizer',
    'Skills & Talents':'skills-talents','Tuning & Crystals':'tuning-crystals',
    'Shipyard & Upgrades':'shipyard-upgrades','Stations & Projects':'stations-projects'
})[page]||wikiSlug(page)]));
function wikiSlug(value){return String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
function wikiEntrySlug(page,name){
    if(page==='Patch Notes'){const match=name.match(/^Release (\d+(?:\.\d+)+)/);if(match)return match[1];}
    if(page==='FAQ'||page==='Advice for New Players / FAQ'){if(/reset talents/i.test(name))return 'reset-talents';}
    if(page==='Calculators'&&name==='Mining and sustainable drone hauling')return 'mining';
    if(page==='Printing'&&name==='T4 Station Design Package')return 'station-design-package';
    if(page==='Overview'&&/^Orefarer Tools /i.test(name))return 'about';
    return wikiSlug(name);
}
function wikiRoute(page,name){return wikiPageSlugs[page]+(name?'/'+wikiEntrySlug(page,name):'');}
function wikiHref(page,name){return '#'+wikiRoute(page,name);}
function wikiParse(){
    let raw;try{raw=decodeURIComponent(location.hash.slice(1));}catch{return null;}
    if(!raw)return {page:'Overview',entry:'',route:''};
    const [key,...rest]=raw.split('/');const page=sections.find(p=>wikiPageSlugs[p]===key);
    return page?{page,entry:rest.join('/'),route:raw}:null;
}
function wikiHistory(route,replace=false){
    const hash='#'+route;if(location.hash===hash)return;
    try{history[replace?'replaceState':'pushState'](null,'',hash);}catch{location.hash=hash;}
}
function wikiNotice(message){
    const status=$('wiki-link-status');if(!status)return;
    status.textContent=message;status.hidden=!message;
    clearTimeout(wikiNotice.timer);if(message)wikiNotice.timer=setTimeout(()=>{status.hidden=true;},4500);
}
async function wikiCopy(route){
    wikiHistory(route);
    const url=location.href;let ok=false;
    try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);ok=true;}}catch{}
    if(!ok){const area=document.createElement('textarea');area.value=url;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();try{ok=document.execCommand('copy');}catch{}area.remove();}
    wikiNotice(ok?(location.protocol==='file:'?'Local file link copied. Use the hosted wiki for shareable links.':'Link copied to clipboard.'):'Link is in your address bar. Copy it to share.');
}
function wikiCopyLink(host,route){
    if(!host||host.querySelector(':scope > .wiki-permalink'))return;
    const a=document.createElement('a');a.className='wiki-permalink';a.href='#'+route;a.title='Copy link to this entry';a.setAttribute('aria-label','Copy link to '+route.split('/').pop().replace(/-/g,' '));
    a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();e.stopPropagation();wikiCopy(route);});host.append(a);
}
function wikiDecorate(){
    const root=$('content'),used=new Set();
    const add=(target,host,name)=>{
        if(!target||!host||!name)return;
        const route=wikiRoute(active,name);
        if(!used.has(route)){target.id=route;used.add(route);}else if(target.id===route)target.removeAttribute('id');
        wikiCopyLink(host,route);
    };
    for(const panel of root.querySelectorAll('.panel')){const h=panel.querySelector(':scope > h2');if(h)add(panel,h,h.textContent.trim());}
    for(const el of root.querySelectorAll('[data-recipe-key]')){const h=el.querySelector(':scope > summary, :scope > h3')||el.querySelector('summary,h3');add(el,h,el.dataset.recipeKey);}
    for(const el of root.querySelectorAll('.faq-item, .faq-item details')){const h=el.querySelector(':scope > summary');add(el,h,h.textContent.trim());}
    for(const el of root.querySelectorAll('.specialty-content')){const h=el.querySelector(':scope > h3');add(el,h,h?.textContent.trim());}
    for(const el of root.querySelectorAll('.wiki-skill,.wiki-talent')){const h=el.querySelector('strong');add(el,h,h?.textContent.trim());}
    if(active==='Resources & Refining')for(const el of root.querySelectorAll('.recipe')){const h=el.querySelector(':scope > strong');add(el,h,h?.textContent.trim());}
    if(active==='Stations & Projects')for(const row of root.querySelectorAll('tbody tr')){const h=row.cells[0];if(D.stations.some(x=>x.name===h?.textContent.trim()))add(row,h,h.textContent.trim());}
    for(const group of root.querySelectorAll('.talent-group')){const h=group.querySelector(':scope > h3');add(group,h,h?.textContent.trim());}
    if(active==='Overview'){const el=root.querySelector('.previous-releases');add(el,el?.querySelector('summary'),'Previous Major Releases');}
    const toc=root.querySelector('.page-contents');if(toc)wikiCopyLink(toc.querySelector('strong'),wikiRoute(active));
}
function wikiPrepare(page,entry){
    if(!entry)return;
    if(page==='Skills & Talents'){
        if(entry==='talents'||D.talent_definitions.some(t=>wikiEntrySlug(page,t[0])===entry)||Object.keys(D.talent_groups).some(g=>wikiEntrySlug(page,g)===entry))profilePage='Talents';
        else if(entry==='skills'||Object.keys(profileSkills).some(k=>wikiEntrySlug(page,k)===entry))profilePage='Skills';
    }
    if(!recipePages.includes(page))return;
    const rows=catalogue().filter(r=>page==='Equipment Upgrades'?['Mining Lasers','Engines','Drone Bays'].includes(r.page):r.page===page);
    const r=rows.find(r=>wikiEntrySlug(page,r.name)===entry)||rows.find(r=>wikiSlug(r.name)===entry);
    if(!r)return;
    const p=recipePrefs[page]||(recipePrefs[page]={view:'Table',tier:'All',sort:'Name',direction:'asc',faction:'All',cols:['Tier','Ingredients','Crafting time','Fee','XP']});
    if(p.tier!=='All'&&p.tier!==String(recipeTier(r)))p.tier='All';
    if(p.faction!=='All'&&r.faction&&p.faction!==(r.faction==='Veyra'?'Veyran':r.faction))p.faction='All';
    if(page==='Ships'){p.tab=r.category;p.specializations||={};if(r.specialization)p.specializations[r.model]=r.name;}
    if(page==='Blueprints'){const model=D.ships.find(s=>s.name===r.model);p.tab=['Containers','Deployables'].includes(model?.category)?model.category:'T'+recipeTier(r);}
    if(page==='Equipment Upgrades')p.tab=r.page;
}
function wikiScroll(route){
    const el=document.getElementById(route);if(!el)return false;
    for(let p=el;p&&p!==$('content');p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
    if(el.classList.contains('recipe-group')){const detail=el.querySelector(':scope > details');if(detail)detail.open=true;}
    requestAnimationFrame(()=>el.scrollIntoView({block:'start',behavior:'instant'}));return true;
}
function wikiNavigate(page,entry='',options={}){
    if(!sections.includes(page))return;
    const route=wikiPageSlugs[page]+(entry?'/'+entry:'');
    if(!options.fromHistory)wikiHistory(route);
    if(active===page&&entry&&!$('search').value&&wikiScroll(route))return;
    active=page;$('search').value='';wikiPrepare(page,entry);draw();
    if(entry){if(!wikiScroll(route))wikiNotice('That entry was not found. The requested wiki page is open.');}
    else if(options.scroll!==false)requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}));
}
function wikiFromLocation(initial=false){
    const parsed=wikiParse();if(!parsed){if(initial)draw();wikiNotice('Unrecognized wiki link. Choose a page from the menu.');return;}
    wikiNavigate(parsed.page,parsed.entry,{fromHistory:true,scroll:!initial});
}
function wikiBind(){
    window.addEventListener('hashchange',()=>wikiFromLocation());
    wikiFromLocation(true);
}
