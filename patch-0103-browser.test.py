"""Browser regression tests for the supplied 0.10.3 patch overlay."""
from pathlib import Path
import json,re,shutil
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'tests';SHOTS=OUT/'screenshots';SHOTS.mkdir(exist_ok=True)
results=[]
def record(name):
    results.append({'name':name,'status':'passed'});print('PASS',name)
source=(ROOT/'Orefarer_Wiki_Standalone_v2.13.html').read_text()
fixture='<script>window.__testStore={};Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>window.__testStore[k]??null,setItem:(k,v)=>window.__testStore[k]=String(v),removeItem:k=>delete window.__testStore[k]}});</script>'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1100});errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(source.replace('<head>','<head>'+fixture,1),wait_until='load');page.set_default_timeout(5000)
    def nav(name):target=page.locator('nav button').filter(has_text=re.compile('^'+re.escape(name)+'$'));target.evaluate("el=>el.closest('details').open=true");target.click()
    def text(id):return page.locator('#'+id).inner_text()
    def option(id,label):page.locator('#'+id).select_option(label=label)
    def fill(id,value):page.locator('#'+id).fill(str(value))
    assert page.evaluate('D.game_version')=='0.10.3';assert '0.10.3' in page.title();record('Header and data show game 0.10.3')
    nav('Shipyard & Upgrades');option('upgradeOld','Delver II');option('upgradeVariant','Iron Delver II')
    assert 'Iron Delver III' in text('upgradeResults');assert 'Iron Crystals' in text('upgradeResults');assert '12.00' in text('upgradeResults');assert 'Laser Head' not in text('upgradeResults')
    assert 'next-tier blueprint for Delver III' in text('upgradeResults') and 'Confirm the required blueprint variant' in text('upgradeResults');record('Mining specialization carries forward for 12 crystals with no extra heads')
    option('upgradeKeepMaterial','No');assert 'Additional specialization inputs' not in text('upgradeResults');record('Removing material specialization removes crystal charge')
    option('upgradeOld','Porter II');option('upgradeVariant','Iron Fuelless Porter II');option('upgradeKeepMaterial','Yes');option('upgradeKeepFuelless','Yes')
    assert 'Iron Fuelless Porter III' in text('upgradeResults');assert 'Iron Crystals' in text('upgradeResults');assert 'Liquid Hydrogen Cartridge' in text('upgradeResults')
    assert '7.00' in text('upgradeResults') and '25.00' in text('upgradeResults');assert 'Supply 1 Porter III Blueprint' in text('upgradeResults');record('Combined Fuelless/material upgrade adds only both tier differences')
    page.screenshot(path=str(SHOTS/'patch-0103-shipyard-desktop.png'),full_page=True)
    option('upgradeKeepFuelless','No');fill('upgradeRank',45)
    assert 'Iron Porter III' in text('upgradeResults');assert '37.50' in text('upgradeResults');assert 'proportional estimate' in text('upgradeResults');record('Dropping Fuelless returns 75% of old cartridges while keeping material')
    option('upgradeOld','Boomerang II');option('upgradeVariant','Fuelless Boomerang II');option('upgradeKeepFuelless','Yes')
    assert '50.00' in text('upgradeResults') and 'Nuclear Fuel Cartridge' in text('upgradeResults');record('Boomerang Fuelless upgrade uses unchanged 50-cartridge difference')
    option('upgradeOld','Storage Container II');assert not page.locator('#upgradeKeepMaterial').is_visible();assert not page.locator('#upgradeKeepFuelless').is_visible();assert 'Storage Container III Blueprint' in text('upgradeResults');record('Container upgrade remains base-only with irrelevant controls hidden')
    option('upgradeOld','Delver IV');assert 'No next-tier model' in text('upgradeResults');record('T4 has no invented next-tier upgrade')
    option('scrapModel','Porter II');option('scrapVariant','Fuelless Porter II');fill('scrapRank',0)
    assert 'Liquid Hydrogen Cartridge' in text('scrapResults') and '15.00' in text('scrapResults');fill('scrapRank',45)
    assert '37.50' in text('scrapResults') and 'rounding' in text('scrapResults');record('Scrap estimator includes Fuelless cartridge returns and rounding limitation')
    option('scrapVariant','General (no specialization)');assert 'Fuelless cartridges returned' not in text('scrapResults');record('Standard craft scrapping does not return Fuelless cartridges')
    nav('Tuning & Crystals');option('tuneCurrent','Rare');option('tuneTarget','Rare');option('tuneUsed','Yes');fill('tuneAttempts',1)
    assert '7.00% chance to restore full charge' in text('tuneResults');assert 'Crystals reserved: 5.00' in text('tuneResults');record('Used Rare recharge shown as 7% for one five-crystal attempt')
    option('tuneCurrent','Epic');option('tuneTarget','Epic');assert '0.10% chance to restore full charge' in text('tuneResults');record('Used Epic can be refreshed without impossible higher-rarity target')
    option('tuneCurrent','Exceptional');option('tuneTarget','Normal');assert '2.00% chance to restore full charge' in text('tuneResults');record('Lower requested target does not bypass recharge threshold')
    option('tuneUsed','No');assert 'No attempts or crystals needed' in text('tuneResults');record('Unused already-met target remains free')
    option('tuneUsed','Yes');fill('tuneAttempts',0);assert '0.00% chance' in text('tuneResults');record('Zero-attempt refresh reports zero probability')
    # Check recipe and cart integration directly without a dependence on expanded row layout.
    desc=page.evaluate("recipeDetail(catalogue().find(x=>x.page==='Blueprints'&&x.name==='Iron Delver II Blueprint'))")
    assert '24.00 items Iron Crystals' in desc and '10.00 items' in desc and 'Iron Laser Head' in desc;record('Blueprint recipe UI displays crystals and fixed laser-head count')
    desc=page.evaluate("recipeDetail(catalogue().find(x=>x.page==='Blueprints'&&x.name==='Deployable Refinery Blueprint'))")
    assert 'specialized deployable' in desc;record('Base deployable blueprint describes specialized source eligibility')
    page.evaluate("saved.cart={'blueprint|Iron Delver II Blueprint':{kind:'blueprint',name:'Iron Delver II Blueprint',qty:1}};active='Shopping Cart';draw();")
    plan=page.evaluate('planCart(Object.values(saved.cart))');assert plan['missing']==[];assert plan['crystals']=={'Iron Crystals':24};assert plan['blueprints']=={'Delver II Blueprint':1}
    assert 'Crystals to supply' in text('cartresults');assert 'Missing printing recipe' not in text('cartresults');record('Cart separates crystal supply from craftable ingredients')
    net=page.evaluate("planCart(Object.values(saved.cart),{'crystal|Iron Crystals':7})");assert net['crystals']=={'Iron Crystals':17};record('Owned crystals reduce remaining demand')
    page.evaluate("saved.cart={'blueprint|Fuelless Porter II Blueprint':{kind:'blueprint',name:'Fuelless Porter II Blueprint',qty:1}};draw();")
    plan=page.evaluate('planCart(Object.values(saved.cart))');assert plan['missing']==[];assert plan['totals']['printed|Liquid Hydrogen Cartridge']==50;record('Fuelless Porter blueprint cart uses halved cartridge requirement')
    nav('Patch Notes');assert page.locator('#content h2').first.inner_text()=='Release 0.10.3 - December 30, 2026'
    for term in ['Player analytics','Move to','gold borders','volume-weighted','Equipment tab','Porter deliveries to refineries']:
        assert term.lower() in text('content').lower(),term
    record('All non-calculator patch changes documented in release notes')
    # Narrow screens must not overflow the document. Tables may scroll internally.
    page.set_viewport_size({'width':390,'height':844})
    for name in ['Shipyard & Upgrades','Tuning & Crystals','Blueprints','Shopping Cart','Advice for New Players / FAQ']:
        page.evaluate('(name)=>{active=name;draw();}',name)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),name
        if name=='Tuning & Crystals':
            option('tuneCurrent','Rare');option('tuneTarget','Rare');option('tuneUsed','Yes');fill('tuneAttempts',1)
            page.screenshot(path=str(SHOTS/'patch-0103-tuning-mobile.png'),full_page=True)
        if name=='Advice for New Players / FAQ':page.screenshot(path=str(SHOTS/'patch-0103-faq-mobile.png'),full_page=True)
    record('Affected pages and FAQ avoid page-wide overflow at 390px')
    assert not errors,errors;record('No JavaScript errors during patch interaction tests')
    browser.close()
(OUT/'patch-0103-browser-results.json').write_text(json.dumps({'checks':len(results),'results':results,'errors':errors},indent=2)+'\n')
print(len(results),'browser patch checks passed.')
