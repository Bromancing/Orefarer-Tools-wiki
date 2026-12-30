from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,json
ROOT=Path(__file__).resolve().parent.parent
source=(ROOT/'Orefarer_Wiki_Standalone_v2.12.html').read_text()
fixture='<script>window.__testStore={};Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>window.__testStore[k]??null,setItem:(k,v)=>window.__testStore[k]=String(v),removeItem:k=>delete window.__testStore[k]}});</script>'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox']);p=b.new_page(viewport={'width':1440,'height':1000});errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content(source.replace('<head>','<head>'+fixture,1),wait_until='load')
 assert p.evaluate('D.version')=='2.12'
 assert p.locator('nav .nav-group').count()==7
 assert p.locator('nav button').count()==28
 assert p.locator('nav summary').filter(has_text='Talent Optimizers (experimental)').count()==1
 print('PASS grouped sidebar, all 28 pages and version')
 p.locator('nav button[data-page="Market & Project Profitability"]').click()
 p.get_by_label('Reward per unit 1',exact=True).fill('60')
 p.get_by_label('Iron Best Ask',exact=True).fill('50')
 assert '1,000.00 credits' in p.locator('#profitResults').inner_text()
 p.get_by_label('Iron Ore Best Ask',exact=True).fill('40')
 assert '1,900.00 credits' in p.locator('#profitResults').inner_text()
 p.get_by_role('button',name='Add owned material').click()
 p.get_by_label('Owned quantity 1',exact=True).fill('100')
 p.get_by_label('Owned ore quality 1',exact=True).fill('50')
 assert '3,900.00 credits' in p.locator('#profitResults').inner_text()
 p.get_by_label('Iron Ore Best Bid',exact=True).fill('30')
 assert '2,430.00 credits' in p.locator('#profitResults').inner_text()
 print('PASS market vs ore route and shared owned-stock valuation')
 p.get_by_label('Revenue type 1',exact=True).select_option('bid');p.get_by_label('Iron Best Bid',exact=True).fill('60')
 assert '120.00' in p.locator('#profitResults').inner_text()
 print('PASS 2% market fee')
 # Programmatic math and shared stock across products
 result=p.evaluate('''()=>profitModel(profitCatalog(),{products:[{key:'refined|Iron',qty:30,mode:'project',reward:60},{key:'refined|Iron',qty:30,mode:'project',reward:60}],owned:[{key:'raw|Iron',qty:100,quality:50}],prices:{'raw|Iron':{ask:40,bid:30},'refined|Iron':{ask:50}}},{feeMult:1,refining:D.refining.products})''')
 assert result['cost']==460 and result['cashProfit']==3140 and result['trace']['Owned: Iron Ore']==50 and result['marketFees']==0,result
 print('PASS shared stock is not double counted')
 result=p.evaluate('''()=>profitModel(profitCatalog(),{products:[{key:'printed|Structural Frame',qty:1,mode:'project',reward:500}],owned:[],prices:{'refined|Iron':{ask:50}}},{refining:D.refining.products})''')
 assert not result['missing'] and result['cost']>300 and result['trace']['Print: Structural Frame']==1,result
 print('PASS printed recipe and fee')
 result=p.evaluate('''()=>profitModel(profitCatalog(),{products:[{key:'fabricated|T2 Engine',qty:1,mode:'project',reward:20000}],owned:[],prices:Object.fromEntries(profitCatalog().filter(x=>x.kind==='refined').map(x=>[x.key,{ask:50}]))},{refining:D.refining.products})''')
 assert not result['missing'] and result['trace']['Fabricate: T1 Engine']==1 and result['trace']['Fabricate: T2 Engine']==1,result
 print('PASS fabricated dependency chain')
 result=p.evaluate('''()=>profitModel(profitCatalog(),{products:[{key:'refined|Iron',qty:100,mode:'project',reward:60}],owned:[],prices:{'raw|Iron':{npc:20}}},{refining:D.refining.products})''')
 assert result['cost']==4100 and not result['missing'],result
 print('PASS NPC ore 50%')
 p.locator('nav button[data-page="Calculators"]').click();p.get_by_role('button',name='Open profitability calculator').click();assert p.get_by_label('Iron Best Ask',exact=True).input_value()=='50'
 print('PASS calculator link and persisted inputs')
 p.screenshot(path=str(ROOT/'tests/screenshots/profitability-desktop.png'),full_page=True)
 p.set_viewport_size({'width':390,'height':844});assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.screenshot(path=str(ROOT/'tests/screenshots/profitability-mobile.png'),full_page=True)
 print('PASS mobile overflow')
 for name in p.evaluate('sections'):
  p.evaluate('(name)=>{active=name;draw()}',name)
  assert p.locator('nav button.active').count()==1,name
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),name
 assert not errors,errors
 print('PASS all 28 pages render, no page errors')
 b.close()
