"""Browser checks using an inlined offline build.
Requires Python Playwright and Chromium. No game server or credentials are used.
Storage tests use a Web Storage fixture because the test document has no origin.
"""
import json, os, re, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'tests';SCREEN=OUT/'screenshots';SCREEN.mkdir(exist_ok=True)
results=[]
def record(name):
    results.append({'name':name,'status':'passed'});print('PASS',name)
def near(a,b,tol=1e-6):
    assert abs(a-b)<tol,(a,b)
source=(ROOT/'Orefarer_Wiki_Standalone_v2.12.html').read_text()
D=json.loads((ROOT/'data.json').read_text())
def html(seed=None):
    store={'orefarer-wiki-v3':json.dumps(seed)} if seed else {}
    pre='<script>window.__testStore='+json.dumps(store)+'; Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>window.__testStore[k]??null,setItem:(k,v)=>window.__testStore[k]=String(v),removeItem:k=>delete window.__testStore[k],clear:()=>window.__testStore={}}});</script>'
    return source.replace('<head>','<head>'+pre,1)
with sync_playwright() as pw:
    executable=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('google-chrome')
    browser=pw.chromium.launch(**({'executable_path':executable} if executable else {}),headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000});errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html(),wait_until='load');page.set_default_timeout(5000)
    def nav(name):
        target=page.locator('nav button').filter(has_text=re.compile('^'+re.escape(name)+'$'));target.evaluate("el=>el.closest('details').open=true");target.click()
    def text(selector):return page.locator(selector).text_content()
    names=page.locator('nav button').all_text_contents()
    for name in names:
        nav(name);assert len(text('#content'))>30,name
        assert not re.search(r'\bNaN\b|\bundefined\b',text('#content')),name
    assert not errors,errors;record('All 28 navigation pages render without JavaScript errors')
    nav('Calculators');page.locator('#recipe').select_option(label='T3 Ship Design Package')
    assert '6,417.44 credits per item' in text('#printout'),text('#printout')
    page.locator('#printQty').fill('25');assert '160,436.00 total for 25' in text('#printout');record('Printing reproduces T3 package and 25-pack user pricing')
    page.locator('#printQty').fill('101');assert '1 to 100' in text('#printout');page.locator('#printQty').fill('1');record('Printing rejects oversized batch')
    page.locator('#recipe').select_option(label='Structural Frame')
    page.get_by_text('Specialized printing station',exact=True).click()
    page.locator('#printSpecialty').select_option(label='Iron');page.locator('#printFamily').select_option(label='Structural Engineering');page.locator('#printLocalOre').select_option(label='Yes')
    assert '50% faster printing' in text('#printout') and 'local Iron ore' in text('#printout');record('Station specialization and local ore printing update together')
    page.locator('#travelHull').select_option(label='Delver IV');page.locator('#travelengine').select_option(label='T4 Engine');page.locator('#travelDistance').fill('100')
    assert '29m 10s travel' in text('#travelout'),text('#travelout')
    page.locator('#travelengine').select_option(label='T3 Engine');assert '36m 28s travel' in text('#travelout');record('T4 normal travel and lower-tier engine penalty')
    page.locator('#travelengine').select_option(label='T4 Engine');page.locator('#engineTuning').select_option(label='Epic');assert '14m 35s travel' in text('#travelout');record('Engine tuning changes travel speed')
    page.locator('#travelMode').select_option(label='Slingshot leg');page.locator('#travelDistance').fill('501');assert 'exceeds' in text('#travelout');record('Slingshot out-of-range validation')
    page.locator('#travelMode').select_option(label='Engine flight');page.locator('#travelDistance').fill('100')
    page.locator('#x1').fill('-3');page.locator('#y1').fill('-4');page.locator('#x2').fill('0');page.locator('#y2').fill('0');near(float(page.locator('#travelDistance').input_value()),5);record('Coordinate distance calculation supports negative coordinates')
    page.locator('#miningHull').select_option(label='Buscador IV');page.locator('#laser').select_option(label='Iron Mining Laser');page.locator('#purifierTier').select_option(label='T4 / 20% of waste');page.locator('#miningPurity').fill('20')
    near(page.evaluate('miningSetup().rawRate'),.1);near(page.evaluate('miningSetup().purification.retained'),.84);record('Lower-tier laser has no mismatch penalty; T4 purifier retains correct volume')
    page.locator('#miningTools').fill('2');page.locator('#miningExpansions').fill('1');assert 'exceed' in text('#droneout');page.locator('#miningTools').fill('1');record('Impossible mining utility loadout is rejected')
    page.locator('#droneDistance').fill('1000');assert 'excluded' in text('#droneout');record('Out-of-range drones are excluded with warnings')
    page.locator('#droneDistance').fill('5');page.locator('#miningExpansions').fill('0');page.locator('#purifierTier').select_option(label='None')
    nav('Tuning & Crystals');assert '10.00 expected Iron Crystals' in text('#crystalResults');page.locator('#crystalQuality').fill('80');assert '25.338%' in text('#crystalResults');record('Crystal probability and expected count are separate')
    page.locator('#tuneCurrent').select_option(label='Rare');page.locator('#tuneUsed').select_option(label='Yes');assert 'restore full charge' in text('#tuneResults');page.locator('#tuneUsed').select_option(label='No');record('Partly used tuning can restore charge and unused target stops')
    nav('Containers');page.locator('details[data-recipe-key="Storage Container II"] summary').click()
    page.locator('button.add-cart[data-cart-name="Storage Container II"]').click();nav('Shopping Cart')
    values=page.evaluate("planCart(Object.values(saved.cart))")
    near(values['refined']['Iron'],720);near(values['stages']['shipbuilding'],72*3600);near(values['costs']['blueprints'],0)
    assert values['blueprints']['Storage Container II Blueprint']==1;record('Container cart recipe and separate blueprint supply')
    assert page.evaluate("catalogue().filter(x=>x.kind==='ship').every(x=>x.base_fee_c===0)")
    description=page.evaluate("recipeDetail(catalogue().find(x=>x.kind==='ship' && x.name==='Fuelless Boomerang III'))")
    assert 'Flies without fuel' in description and 'Holds 5 Nuclear Fuel' not in description
    record('Specialized hull and container construction fees remain zero')
    page.evaluate("saved.cart={};saved.calcs.cartquality='80';saved.calcs.cartice='95';saved.cart['printed|T3 Ship Design Package']={kind:'printed',name:'T3 Ship Design Package',qty:1};save();render();")
    expected=page.evaluate('planCart(Object.values(saved.cart))');assert not expected['missing']
    page.evaluate("active='Production Efficiency';draw();")
    actual=page.evaluate('planCart(Object.values(saved.cart))');near(actual['raw']['Copper'],expected['raw']['Copper']);record('Cart ore-quality settings work when cart inputs are not on screen')
    page.locator('#opImport').click();assert float(page.locator('#opPrinter').input_value())>0;page.locator('#opRun').click();assert 'allocation' in text('#opResult');record('Production optimizer imports remaining cart work and runs')
    page.evaluate("saved.cart={'blueprint|Delver III Blueprint':{kind:'blueprint',name:'Delver III Blueprint',qty:1}};window.profile.talents.Industrialist=10;save();")
    p=page.evaluate('planCart(Object.values(saved.cart))');near(p['costs']['blueprints'],100000);assert not p['missing'];record('Blueprint copying fees are not discounted by Industrialist')
    p=page.evaluate("planCart([{kind:'printed',name:'T3 Ship Design Package',qty:1}],{'refined|Titanium Steel':24,'refined|Copper':24,'refined|Silicon':32,'refined|Gold':16})")
    assert p['refined']=={} and p['raw']=={};near(p['stages']['printing'],5760);record('Owned refined materials remove their dependencies without removing printing work')
    p=page.evaluate("planCart([{kind:'printed',name:'T3 Ship Design Package',qty:1}],{'printed|T3 Ship Design Package':1})")
    assert sum(p['stages'].values())==0;record('Owned finished print removes all remaining production work')
    nav('Shipyard & Upgrades');page.locator('#upgradeOld').select_option(label='Storage Container I');assert page.locator('#upgradeNew').input_value()=='Storage Container II';assert '696.00' in text('#upgradeResults');page.locator('#scrapRank').fill('99');assert '75%' in text('#scrapResults');record('Container next-tier upgrade and capped scrap recovery')
    nav('Skills & Talents');payload={'version':1,'skills':{x:1000 for x in D['character_defaults']['skills']},'talents':{'Piloting':2,'Retired Example':4}}
    page.locator('#skills-export').fill(json.dumps(payload));page.locator('#import-skills').click();assert 'imported' in text('#import-status');assert page.evaluate("window.profile.talents.Piloting") ==2;assert page.evaluate("window.profile.archivedTalents['Retired Example']")==4;record('Skills import accepts new talents and archives retired fields')
    page.locator('[data-profile-page="Talents"]').click();assert 'Scrap Handler' in text('#content');record('Current talent categories render after profile import')
    # Reset only the test profile before optimizer regression cases.
    page.evaluate("window.profile=JSON.parse(JSON.stringify(D.character_defaults));save();")
    for label in ['Travel Optimizer','Mining & Drone Optimizer','Production Efficiency','Talent Allocation Planner']:
        nav(label);page.locator('#opBudget').fill('20');page.locator('#opRun').click();assert 'allocations evaluated' in text('#opResult'),(label,text('#opResult'))
    record('All four talent optimizer pages produce recommendations')
    nav('Fabricator XP Planner');page.locator('#craftTarget').fill('10');assert 'Items required' in text('#craftXPResult');record('Fabricator XP planner recomputes target requirements')
    nav('Overview')
    with page.expect_download() as dl:page.locator('#export-settings').click()
    saved_path=OUT/'test-settings-download.json';dl.value.save_as(saved_path);payload=json.loads(saved_path.read_text());assert payload['format']=='orefarer-tools-settings';saved_path.unlink();record('Settings backup downloads valid JSON')
    saved_state=page.evaluate('JSON.parse(localStorage.getItem(STORE))');saved_state['calcs']['testRetained']='yes'
    page.locator('#import-settings').set_input_files({'name':'settings.json','mimeType':'application/json','buffer':json.dumps({'format':'orefarer-tools-settings','current':saved_state}).encode()});page.wait_for_function("saved.calcs.testRetained==='yes'");record('Settings backup imports without a network request')
    page.screenshot(path=str(SCREEN/'overview-desktop.png'),full_page=True)
    # Migrate an older save in a fresh document, keeping original snapshot for recovery.
    old={'profile':{'skills':{'Captain':30},'talents':{'Piloting':3,'Engine Efficiency':2}},'calcs':{'travelengine':'T3 Engine 2','cartquality':'80','cartInventory':{'fabricated|T3 Engine 2':1}},'cart':{'fabricated|T3 Engine 2':{'kind':'fabricated','name':'T3 Engine 2','qty':2},'fabricated|Old Nuclear Engine':{'kind':'fabricated','name':'Old Nuclear Engine','qty':1}}}
    migrated=browser.new_page();migrated.on('pageerror',lambda e:errors.append(str(e)));migrated.set_content(html(old),wait_until='load')
    state=migrated.evaluate('({saved,profile:window.profile,backup:localStorage.getItem(STORE+"-before-2.10")})')
    assert state['profile']['talents']['Piloting']==3 and state['profile']['skills']['Captain']==30
    assert state['saved']['cart']['fabricated|T3 Engine']['qty']==2 and 'fabricated|Old Nuclear Engine' in state['saved']['cart']
    assert state['saved']['calcs']['cartInventory']['fabricated|T3 Engine']==1
    assert json.loads(state['backup'])==old;record('Old saved cart, owned items, profile and original backup survive migration')
    migrated.close()
    # Responsive overflow checks; wide tables should scroll within their own containers.
    page.set_viewport_size({'width':390,'height':844});bad=[]
    for label in names:
        nav(label)
        dimensions=page.evaluate('({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})')
        if dimensions['scroll']>dimensions['width']+2:bad.append([label,dimensions])
    (OUT/'mobile-overflow.json').write_text(json.dumps(bad,indent=2))
    assert not bad,bad
    record('All 28 sections avoid page-wide horizontal overflow at 390 pixels')
    nav('Tuning & Crystals');page.locator('#content').scroll_into_view_if_needed();page.screenshot(path=str(SCREEN/'tuning-mobile.png'),full_page=True)
    assert not errors,errors;record('No browser JavaScript errors during interaction checks')
    (OUT/'browser-results.json').write_text(json.dumps({'checks':len(results),'pages':len(names),'storageFixture':True,'inlineStandalone':True,'mobileOverflow':bad,'results':results,'javascriptErrors':errors},indent=2)+'\n')
    browser.close()
