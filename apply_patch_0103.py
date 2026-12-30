"""Apply the supplied 0.10.3 release notes to the verified 0.10.2 extraction.

The original catalog and its SHA-256 remain unchanged. Only explicitly changed
mechanics are overlaid; copy fees, durations and unchanged recipes are retained.
"""
from copy import deepcopy


def apply_patch(data, catalog):
    data['version'] = '2.12'
    data['game_version'] = '0.10.3'
    data['source'] = deepcopy(catalog['source'])
    data['source']['baseClientVersion'] = '0.10.2'
    data['source']['effectiveVersion'] = '0.10.3'
    data['source']['patchNotes'] = list(dict.fromkeys(data['source']['patchNotes'] + ['0.10.3']))
    data['source']['overlays'] = [{
        'version': '0.10.3', 'publishedLocal': '2026-12-30 08:07:53',
        'source': 'User-supplied developer patch notes',
        'file': 'PATCH_NOTES_0.10.3.md',
        'scope': 'Blueprint specialization, carryover upgrades, cartridge recovery, tuning and reference guidance.'
    }]
    names = data['item_names']
    data['crystal_items'] = []
    for crystal_id in catalog['tuning']['crystalIds']:
        material = 'water' if crystal_id == 'engine_crystal' else crystal_id.removesuffix('_crystal')
        title = 'Engine Crystals' if material == 'water' else names[material] + ' Crystals'
        names[crystal_id] = title
        data['crystal_items'].append({'id': crystal_id, 'name': title, 'materialId': material})

    def crystal(material):
        return names['engine_crystal' if material == 'water' else material + '_crystal']

    originals = {b['id']: b for b in catalog['blueprints']}
    models = {s['name']: s for s in data['ships']}
    deployables = {s['id']: s for s in catalog['deployables']}
    for b in data['blueprints']:
        source = originals[b['id']]
        model = models[b['model']]
        family = model['ship_type']
        spec = source['specialization']
        b['model_type'] = family
        b['material_specialization'] = None
        b['crystal_name'] = None
        b['specialization_crystals_per_tier'] = 0
        b['specialization_crystals_total'] = 0
        b['fuelless'] = bool(spec and (spec == 'fuelless' or spec.startswith('fuelless_')))
        b['cartridge_name'] = None
        b['cartridges_per_tier'] = 0
        b['cartridges_total'] = 0
        if b['fuelless']:
            b['cartridge_name'] = 'Liquid Hydrogen Cartridge' if family == 'porter' else 'Nuclear Fuel Cartridge'
            b['cartridges_per_tier'] = 25 if family == 'porter' else 50
            b['cartridges_total'] = b['cartridges_per_tier'] * b['tier']
            if spec == 'fuelless':
                b['requirements'][b['cartridge_name']] = b['cartridges_total']
                b['copy_cartridges'] = {b['cartridge_name']: b['cartridges_total']}
        if spec and spec != 'fuelless':
            req = {key: value for key, value in b['requirements'].items() if key.endswith(' Blueprint')}
            material = spec.removeprefix('fuelless_')
            if source.get('moduleId'):
                material = deployables[source['moduleId']]['material']
                total = 25
                per_tier = 0  # Flat total, not 25 per tier.
            else:
                per_tier = 7 if family in ['porter', 'boomerang', 'tender'] else 12
                total = per_tier * b['tier']
                b['material_specialization'] = material
            b['crystal_name'] = crystal(material)
            b['specialization_crystals_per_tier'] = per_tier
            b['specialization_crystals_total'] = total
            req[crystal(material)] = total
            if family in ['mining', 'buscador', 'narwal', 'dart']:
                alloy = next((a for a in catalog['alloyOres'] if a['finishedId'] == material), None)
                materials = [alloy['primary'], alloy['secondary']] if alloy else [material]
                for resource in materials:
                    req[names[resource + '_laser_head']] = 10
            b['requirements'] = req
            b['requirements_source'] = '0.10.3 developer patch notes'
        if family == 'deployable' and not spec:
            b['copy_accepts_specialized_deployables'] = True
            b['copy_source_models'] = [s['name'] for s in catalog['deployables']
                                       if s['id'] == b['base_model_id'] or s.get('parent') == b['base_model_id']]

    data['mechanics']['blueprintSpecialization'] = {
        'shuttleCrystalsPerTier': 7, 'atlasAndMiningCrystalsPerTier': 12,
        'deployableCrystalsTotal': 25, 'miningLaserHeadsPerMaterial': 10,
        'materialCarryover': 'Pay only the increase in matching crystals when retaining the same material specialization.',
        'source': '0.10.3 developer patch notes'
    }
    data['mechanics']['shuttles'].update({
        'fuellessCartridgesPerTier': {'porter': 25, 'boomerang': 50},
        'fuellessUpgrade': 'Use a standard next-tier blueprint and pay only the difference in cartridges.',
        'fuellessCartridgeRecovery': 'Scrapping or dropping Fuelless returns 30-75% according to Scrap Handler.',
        'cartridgeRecoveryRounding': 'Not specified by patch notes; display proportional estimate.'
    })
    data['tuning'].update({'partiallyUsedCanReroll': True, 'fullChargeOnMatchOrBetter': True,
                          'partialEquipmentTradeUnchanged': True, 'rulesSource': '0.10.3 developer patch notes'})
    data['mechanics']['inventory'] = {'sameOreStacksEverywhere': True,
        'qualityMerge': 'sum(volume * quality) / sum(volume)',
        'moveSingleStack': 'Move as much as fits and leave the remainder.',
        'containerToHomeEquipment': True, 'source': '0.10.3 developer patch notes'}
    return data
