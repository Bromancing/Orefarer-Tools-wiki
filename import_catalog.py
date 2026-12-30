"""Build the site's compatible database from the supplied static-client catalog.
No network, browser session, credentials, or executable game bundle are needed.
"""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent.parent
cat = json.loads((ROOT / 'catalog-0.10.2.json').read_text())
old = json.loads((ROOT / 'data.json').read_text())
name_map = {k: k.replace('_', ' ').title() for k in [
    'iron','copper','silicon','carbon','titanium','tin','nickel','silver','gold','uranium',
    'water','steel','titanium_steel','bronze','cupronickel','invar','silicarb','methane']}
name_map.update({'fuel': 'Liquid Hydrogen', 'chemical_fuel_cartridge': 'Liquid Hydrogen Cartridge',
                 'fuel_cartridge': 'Nuclear Fuel Cartridge', 'asteroid_dust': 'Asteroid Dust'})
for key in ['printing','fabrication','designPackages','engines','lasers','dustCollectors','orePurifiers',
            'cargoExpansions','auxiliaryFuelTanks','wayfarerBays','droneBays','haulingDrones','bees',
            'ships','containers','deployables','blueprints']:
    for x in cat[key]:
        name_map[x['id']] = x['name']
for x in cat['alloyOres']:
    name_map[x['id']] = 'Unrefined ' + x['name']

def name(i):
    if i not in name_map:
        raise ValueError('Unresolved item: '+i)
    return name_map[i]

def inputs(recipe, kind):
    return {name(x['itemId']): x['amount'] for x in recipe.get('inputs', []) if x['kind'] == kind}

stats = {}
for key in ['engines','lasers','dustCollectors','orePurifiers','cargoExpansions','auxiliaryFuelTanks',
            'wayfarerBays','droneBays','haulingDrones','bees']:
    for x in cat[key]: stats[x['id']] = x
skill_names = {'printer':'Printer', 'fabricator':'Fabricator','mining':'Miner','refining':'Refiner'}

def production(r):
    stat = stats.get(r['id'], {})
    t = stat.get('type')
    category = {'laser':'Mining lasers','engine':'Engines','drone':'Drones','bee':'Bees','drone_bay':'Drone Bays'}.get(t, 'Utility Modules' if t or r['id'] in ['mobile_radar','asteroid_survey_radar'] else 'Station equipment')
    if r['id']=='delivery_drone': category='Drones'
    rec = {'id':r['id'],'name':r['name'],'category':category,'base_seconds':r['durationSeconds'],
           'base_fee_c':r['baseFeeCredits'],'inputs_m3':inputs(r,'refined'),'inputs_items':inputs(r,'printed'),
           'description':stat.get('description',''),'spec':stat}
    for k in ['faction','tier','requiredLevel']:
        if k in r:rec[k]=r[k]
        elif k in stat:rec[k]=stat[k]
    if 'requiredSkill' in r:rec['requiredSkill']=skill_names.get(r['requiredSkill'],r['requiredSkill'])
    if t=='laser':
        rec.update(ore=name(stat['materials'][0]) if stat['materials'][0]!='water' else 'Ice',
                   targets=[name(x) if x!='water' else 'Ice' for x in stat['materials']],
                   variant='Standard', mining_rate_m3_s=stat['rate'],fuel_cartridge_pct_per_min=0,
                   mining_level_required=max(1,(stat['tier']-1)*10,20 if stat['materials'][0].startswith('unrefined_') else 10 if stat['materials'][0] in ['tin','nickel'] else 1))
        rec['description'] = f"Mines {', '.join(rec['targets'])} at {stat['rate']} m3/s before talents and tuning. No lower-tier laser speed penalty."
    if t=='engine':
        rec.update(seconds_per_distance=stat['timePerDistance'],cartridge_pct_per_distance=0)
        rec['description'] = f"{stat['timePerDistance']} seconds per distance on a 1x hull before talents, tuning and fittings. No engine fuel. Each missing engine tier multiplies speed by 0.8."
    return rec

prints = [production(r) for r in cat['printing'] if not r.get('recovery')]
fabs = [production(r) for r in cat['fabrication']]
models=[]
for x in cat['ships']:
    mounts=x.get('mounts',[])
    v={'id':x['id'],'name':x['name'],'tier':x['tier'],'ship_type':x['shipType'],
       'category':'Drones' if x.get('remoteOnly') else 'Ships','remote_only':bool(x.get('remoteOnly')),
       'description':x['description'],'travel_multiplier':x.get('travelTimeMultiplier',1),
       'travel_limit':{1:50,2:75,3:100,4:100}[x['tier']], 'slingshot_limit':{1:250,2:375,3:500,4:500}[x['tier']],
       'cargo_slots':x['slots'],'slot_depth_m3':x['slotVolume'],'mining_mounts':mounts.count('laser'),
       'drone_bays':mounts.count('drone_bay'),'utility_slots':mounts.count('utility'),
       'fuel_slots':mounts.count('fuel'),'cartridge_capacity':x.get('fuelPerSlot',x['tier']*5) if 'fuel' in mounts else 0,
       'construction_hours':x['buildSeconds']/3600,'construction_materials_m3':{name(k):v for k,v in x['costs'].items()},
       'construction_items':{},'base_fee_c':0,'non_ore_depth_multiplier':x.get('nonOreDepth',1)}
    if x.get('integratedDrive'):v['integrated_drive']=x['integratedDrive']
    if x.get('faction'):v['faction']=x['faction']
    models.append(v)
for x in cat['containers']:
    models.append({'id':x['id'],'name':x['name'],'tier':x['tier'],'ship_type':'container','category':'Containers',
                   'remote_only':True,'description':'Fixed-depth station storage. Does not nest and does not gain Tetris Master capacity.',
                   'cargo_slots':x['count'],'slot_depth_m3':x['depth'],'packed_m3':x['volume'],
                   'construction_hours':x['buildSeconds']/3600,'construction_materials_m3':{name(k):v for k,v in x['costs'].items()},
                   'construction_items':{},'base_fee_c':0})
for x in cat['deployables']:
    # Each deployable variant has an actual construction recipe, not its legacy inputs.
    models.append({'id':x['id'],'name':x['name'],'tier':4,'ship_type':'deployable','category':'Deployables',
                   'remote_only':True,'faction':x['faction'],'description':x.get('description','Player-station infrastructure transported by a Pioneer I.'),
                   'construction_hours':x['durationSeconds']/3600,'construction_materials_m3':inputs(x,'refined'),
                   'construction_items':inputs(x,'printed'),'base_fee_c':0})
model_by_id={x['id']:x for x in models}
base_by_id={b['modelId']:b for b in cat['blueprints'] if not b['specialization']}
blueprints=[]
for b in cat['blueprints']:
    spec=b['specialization'];model_id=b.get('moduleId', b['modelId']);model=model_by_id[model_id]
    specialized=bool(spec and spec!='fuelless')
    req={}
    if specialized:
        source_id=b['modelId']
        if spec.startswith('fuelless_'):
            source_id+='__fuelless'
        req[name('blueprint_'+source_id)]=1
        resource=spec.removeprefix('fuelless_')
        if b.get('moduleId'):
            mod=next(x for x in cat['deployables'] if x['id']==b['moduleId'])
            req[name(mod['material'])]=2000
        elif model.get('ship_type') in ['porter','boomerang']:
            req[name(resource)]=500*b['tier']
        elif b['modelId'].startswith('hauling_ship_'):
            req[name(spec)]=1000*b['tier']
        else:
            alloy=next((x for x in cat['alloyOres'] if x['finishedId']==spec),None)
            for mat in [alloy['primary'],alloy['secondary']] if alloy else [spec]:
                req[name(mat+'_laser_head')]=50*b['tier']
    else:
        if b.get('copyItemId'):req[name(b['copyItemId'])]=b['copyItemCount']
        if b.get('copyCartridge'):req[name(b['copyCartridge'])]=b['copyCartridgeCount']
    craft=model['name'] if b.get('moduleId') else b['name'].removesuffix(' Blueprint')
    v={'id':b['id'],'name':b['name'],'model':model['name'],'craft':craft,'tier':b['tier'],
       'specialization':spec if not b.get('moduleId') else None,
       'method':'Specialize' if specialized else 'Copy','fee':b['specializationFee'] if specialized else b['copyFee'],
       'seconds':b['copySeconds'],'requirements':req,'npcSold':b['npcSold'],
       'npcPrice':b['npcPrice'] if b['npcSold'] else None,'referenceNpcPrice':b['npcPrice'],
       'copy_fee':b['copyFee'],'copy_items':{name(b['copyItemId']):b['copyItemCount']} if b.get('copyItemId') else {},
       'base_model_id':b['modelId']}
    if b.get('faction'):v['faction']=b['faction']
    if not spec and b.get('upgradeItemId'):v['upgrade']={'source':b['copySourceName'],'fee':b['upgradeFee'],'item':name(b['upgradeItemId']),'count':b['upgradeItemCount']}
    if model.get('slot_depth_m3') is not None:
        v['depth']=model['slot_depth_m3']*(2 if spec and model.get('ship_type') in ['hauling','porter','boomerang'] and spec!='fuelless' else 1)
    if spec and model.get('mining_mounts'):
        laser=next((l for l in cat['lasers'] if l['tier']==b['tier'] and l['materials'][0] in [spec,'unrefined_'+spec]),None)
        if laser:v['fixedLaser']={'name':laser['name'],'rate':laser['rate']*1.25,'id':laser['id']}
    blueprints.append(v)

talent_defs=[]
for x in cat['talents']:
    unit={'walletCapacity':'coins','contractSpecialist':'slots','marketeer':'orders'}.get(x['id'],'percent')
    per=x['bonusPerRank']*(100 if unit=='percent' else 1)
    talent_defs.append([x['name'],x['description'],per,unit,'compounded' in x['description']])

out={**old,'version':'2.10','game_version':'0.10.2','currency':'credits',
     'source':cat['source'], 'printing':prints,'fabrication_recipes':fabs,'ships':models,
     'blueprints':blueprints,'engines':[x for x in fabs if x['spec'].get('type')=='engine'],
     'mining_lasers':[x for x in fabs if x['spec'].get('type')=='laser'],
     'drone_specs':[{'id':x['id'],'name':x['name'],'tier':x['tier'],'cargo_m3':x['capacity'],
                     'seconds_per_distance':x['timePerDistance'],'fuel_m3_per_distance':x['fuelPerDistance'],'tank_m3':x['fuelCapacity']} for x in cat['haulingDrones']],
     'talent_definitions':talent_defs,'talent_groups':{x['name']:[next(t['name'] for t in cat['talents'] if t['id']==i) for i in x['ids']] for x in cat['talentCategories']},
     'alloys':[{'name':x['name'],'id':x['finishedId'],'primary':name(x['primary']),'secondary':name(x['secondary']),'share':x['primaryShare'],'level':x['skillLevel']} for x in cat['alloyOres']],
     'mechanics':cat['mechanics'],'tuning':cat['tuning'],'crystals':cat['crystals'],'experience':cat['experience'],
     'containers':cat['containers'],'specializations':cat['stationPrintSpecializations'],
     'legacy_recovery':cat['printing'][0:0]+[r for r in cat['printing'] if r.get('recovery')],
     'item_names':name_map,'catalog_counts':{key:len(cat[key]) for key in ['ships','containers','printing','fabrication','blueprints']}}
out['character_defaults']={'skills':{k:1 for k in ['Miner','Refiner','Printer','Fabricator','Builder','Ship Constructor','Trader','Drone Operator','Captain','Explorer','Long Distance Traveler']},'talents':{x['name']:0 for x in cat['talents']}}
out['mechanics']['slingshot'].update({'queueIntervalSeconds':60,'accelerationOptions':[{'boost':5,'coins':1,'minimumBaseTime':0},{'boost':7.5,'coins':3,'minimumBaseTime':60},{'boost':10,'coins':6,'minimumBaseTime':120}],
   'notes':'Client o7 uses q4(engine), preferring baseUnfueledTimePerDistance supplied by server. Live adjusted engine time may be entered explicitly.'})
# Preserve the imported directory only as a dated snapshot, not a claim of live services.
out['station_directory_date']='2026-12-07'
# Stable aliases for retained products. Removed recipes are not silently converted.
aliases={f'T{t} Engine 2':f'T{t} Engine' for t in range(1,5)}
for l in out['mining_lasers']:
    if l['name'].startswith('T1 '):aliases[l['name'][3:]]=l['name']
    if l['name'].startswith('T3 Veyran '):aliases[l['name'][3:]]=l['name']
out['item_aliases']=aliases
# Apply verified release-note changes after rebuilding the unchanged base catalog.
from apply_patch_0103 import apply_patch
out = apply_patch(out, cat)
# Keep the resource order/layout, but synchronize all definitions above.
(ROOT/'data.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
(ROOT/'data.js').write_text('/* Generated by tools/import_catalog.py. */\nwindow.OREFARER_DATA = '+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
known={r['name'] for r in prints+fabs}|set(name_map.values())
unknown=sorted({k for r in prints+fabs for k in r['inputs_m3']|r['inputs_items'] if k not in known})
assert not unknown,unknown
assert len({r['name'] for r in prints+fabs})==len(prints)+len(fabs)
assert all(x['base_fee_c']==x['base_seconds']/60 for x in prints+fabs)
print('Imported',len(prints),'active prints,',len(fabs),'fabrications,',len(models),'models,',len(blueprints),'blueprints.')
