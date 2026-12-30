from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,json
ROOT=Path(__file__).resolve().parent.parent
base='about:blank'; results=[]
def record(name): results.append(name);print('PASS',name,flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox']);ctx=b.new_context(viewport={'width':1440,'height':1000},permissions=['clipboard-read','clipboard-write']);p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));source=(ROOT/'Orefarer_Wiki_Standalone_v2.13.html').read_text();fixture='<script>window.__testStore={};Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>window.__testStore[k]??null,setItem:(k,v)=>window.__testStore[k]=String(v),removeItem:k=>delete window.__testStore[k]}});window.__copied="";document.execCommand=()=>{window.__copied=document.querySelector("body > textarea").value;return true};</script>';html=source.replace('<head>','<head>'+fixture,1);p.evaluate("location.hash='calculators/travel'");p.set_content(html,wait_until='load')
 def direct(route):
  p.evaluate('(r)=>location.hash=r',route);p.wait_for_function('(r)=>document.getElementById(r)!==null',arg=route);return p.locator('[id='+json.dumps(route)+']').first
 def nav(page):
  e=p.locator('nav button[data-page='+json.dumps(page)+']');e.evaluate("el=>el.closest('details').open=true");e.click()
 for route in ['calculators/travel','calculators/mining','ships/porter-iii','engines/t2-engine','printing/station-design-package','patch-notes/0.10.3','faq/reset-talents','blueprints/porter-iii-blueprint','resources/iron','stations-projects/directorate-hq','skills-talents/piloting']:
  el=direct(route);assert el.is_visible(),route
  if el.evaluate('(e)=>e.tagName==="DETAILS"'):assert el.evaluate('e=>e.open'),route
  record('Direct link '+route)
 p.evaluate("location.hash='profitability'");p.wait_for_function("document.querySelector('nav button.active').dataset.page==='Market & Project Profitability'");assert p.locator('nav button.active').inner_text()=='Market & Project Profitability';record('Direct page route')
 nav('Engines');nav('Printing');p.go_back();p.wait_for_function("document.querySelector('nav button.active').dataset.page==='Engines'");p.go_forward();p.wait_for_function("document.querySelector('nav button.active').dataset.page==='Printing'");record('Browser back and forward')
 direct('engines/t2-engine');p.locator('[id="engines/t2-engine"] .wiki-permalink').click();assert p.evaluate('window.__copied')==base+'#engines/t2-engine';assert p.locator('[id="engines/t2-engine"]').evaluate('e=>e.open');record('Copy link without closing recipe')
 p.locator('select[data-recipe-pref="view"]').select_option('Cards');assert p.locator('[id="engines/t2-engine"]').is_visible();p.locator('select[data-recipe-pref="view"]').select_option('Expandable');assert p.locator('[id="engines/t2-engine"]').is_visible();record('Same recipe anchor across table, cards and expandable views')
 p.locator('select[data-recipe-pref="tier"]').select_option('1');p.evaluate("wikiFromLocation(true)");assert p.locator('[id="engines/t2-engine"]').is_visible();record('Deep link overrides incompatible tier filter')
 direct('blueprints/porter-iii-blueprint');assert p.locator('[data-recipe-tab="T3"]').get_attribute('aria-pressed')=='true';record('Blueprint tier selected')
 variant=p.evaluate("catalogue().find(r=>r.page==='Ships'&&r.model==='Porter III'&&r.specialization).name");route='ships/'+p.evaluate('wikiSlug('+json.dumps(variant)+')');el=direct(route);assert el.is_visible();assert variant in el.inner_text();record('Specialized ship variant selected')
 direct('faq/reset-talents');assert p.locator('[id="faq/reset-talents"]').count()==1;record('Repeated FAQ entries use a single target')
 direct('calculators/travel');p.locator('#travelDistance').fill('123');nav('Engines');p.go_back();p.wait_for_selector('#travelDistance');assert p.locator('#travelDistance').input_value()=='123';record('Navigation retains saved calculator settings')
 direct('engines/t2-engine');link=p.locator('[id="engines/t2-engine"] [data-ingredient]').first;target=link.get_attribute('href');assert target.startswith('#');link.click();p.wait_for_function('r=>document.getElementById(r)!==null',arg=target[1:]);assert p.url.endswith(target);record('Ingredient link opens exact item')
 direct('calculators/travel');p.locator('.page-contents a[data-wiki-section="mining"]').click();assert p.url.endswith('#calculators/mining');record('On this page links')
 p.evaluate("location.hash='engines/no-such-engine'");p.wait_for_function("!document.querySelector('#wiki-link-status').hidden");assert p.locator('#wiki-link-status').is_visible();assert p.locator('nav button.active').inner_text()=='Engines';record('Unknown entry gracefully opens page')
 p.evaluate("location.hash='unknown-page'");p.wait_for_function("document.querySelector('#wiki-link-status').textContent.includes('Unrecognized')");assert p.locator('#wiki-link-status').is_visible();record('Unknown page graceful fallback')
 p=ctx.new_page();p.evaluate("location.hash='faq/reset-talents'");p.set_content(html,wait_until='load');p.wait_for_selector('[id="faq/reset-talents"]');assert p.locator('[id="faq/reset-talents"]').evaluate('e=>e.open');record('Standalone deep link')
 p.set_viewport_size({'width':390,'height':844});p.evaluate("location.hash='ships/porter-iii'");p.wait_for_selector('[id="ships/porter-iii"]');assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');record('Mobile deep link and layout')
 assert not errors,errors;record('No page errors')
 b.close()
(ROOT/'tests'/'anchors-results.json').write_text(json.dumps(results,indent=2))
