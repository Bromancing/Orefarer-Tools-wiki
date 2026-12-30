/* Pure calculator math for the supplied 0.10.2 client plus 0.10.3 patch notes. No network or account access. */
(function (root) {
    'use strict';
    const finite = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;
    const nonnegative = value => Math.max(0, finite(value));
    const clamp = (value, low, high) => Math.min(high, Math.max(low, finite(value)));
    const cents = value => Math.round((value + Number.EPSILON) * 100) / 100;
    const tuningBonuses = [0, .10, .20, .35, .60, 1];
    const rollChances = [0, .75, .18, .05, .019, .001];
    const rank = value => Math.floor(clamp(value, 0, 5));
    const tierPenalty = (hull, engine) => .8 ** Math.max(0, hull - engine);
    function crystals(volume, qualityPercent) {
        const quality = clamp(qualityPercent, 0, 100) / 100;
        const rolls = Math.round(nonnegative(volume) * 100);
        const expectedPerM3 = .01 * (.1 / Math.max(.1, quality)) ** Math.log10(50);
        return {volume: rolls / 100, expectedPerM3, expected: rolls * expectedPerM3 / 100,
            atLeastOne: -Math.expm1(rolls * Math.log1p(-expectedPerM3 / 100)),
            perM3: -Math.expm1(100 * Math.log1p(-expectedPerM3 / 100)),
            averageVolume: 1 / expectedPerM3, refined: cents(rolls / 100 * quality)};
    }
    function purifier(qualityPercent, wastePercent = 0) {
        const q = Math.round(clamp(qualityPercent, 0, 100) * 100) / 10000;
        const retained = 1 - (1 - q) * clamp(wastePercent, 0, 100) / 100;
        return {retained, quality: Math.round(q / retained * 10000) / 10000,
            savedFraction: 1 - retained};
    }
    function tuning(current, target, attempts, partiallyUsed = false) {
        current = rank(current); target = rank(target); attempts = Math.floor(clamp(attempts, 0, 1000000));
        const recharge = Boolean(partiallyUsed && current > 0);
        if (!recharge && current >= target) return {p:1, probability:1, expectedAttempts:0, expectedLimited:0,
            crystals:0, seconds:0, reserve:0, maximumSeconds:0, effectiveTarget:current, alreadyMet:true};
        // A used fitting needs a matching-or-better roll to refresh. A lower
        // selected target cannot make a failed lower-rarity roll count as success.
        const effectiveTarget = Math.max(1, target, recharge ? current : 0);
        const p = rollChances.slice(effectiveTarget).reduce((a,b) => a+b, 0);
        const probability = p >= 1 ? (attempts ? 1 : 0) : -Math.expm1(attempts * Math.log1p(-p));
        const expectedLimited = probability / p;
        return {p, probability, expectedAttempts:1/p, expectedLimited, crystals:5*expectedLimited,
            seconds:300*expectedLimited, reserve:5*attempts, maximumSeconds:300*attempts,
            effectiveTarget, recharge, rechargeOnly:recharge && target<=current, alreadyMet:false};
    }
    function tuningRoll(current, used, result) {
        current=rank(current);result=rank(result);used=nonnegative(used);
        if(result<1) return {error:'A tuning attempt must return Normal or higher.'};
        const restored=result>=current;
        return {rank:Math.max(current,result),used:restored?0:used,restored};
    }
    function cartridgeRecovery(count, scrapRank) {
        const percent=Math.min(75,30+Math.floor(nonnegative(scrapRank)));
        // The notes specify a percentage, but not whole-item rounding.
        return {percent,count:cents(nonnegative(count)*percent/100),roundingUnconfirmed:true};
    }
    function specializationCarryover(o) {
        const oldTier=Number(o.oldTier),newTier=Number(o.newTier);
        if(!Number.isInteger(oldTier)||!Number.isInteger(newTier)||oldTier<1||newTier>4||newTier!==oldTier+1)
            return {error:'Choose the next tier in the same model family.'};
        const inputs={},returns={},delta=newTier-oldTier;
        if(o.crystalName && o.keepMaterial) inputs[o.crystalName]=nonnegative(o.crystalsPerTier)*delta;
        if(o.cartridgeName) {
            if(o.keepFuelless) inputs[o.cartridgeName]=nonnegative(o.cartridgesPerTier)*delta;
            else returns[o.cartridgeName]=cartridgeRecovery(nonnegative(o.cartridgesPerTier)*oldTier,o.scrapRank).count;
        }
        return {inputs,returns,cartridgeReturnIsEstimate:Object.keys(returns).length>0};
    }
    function travel(o) {
        const R = o.rank || (()=>0), hull=o.hull, engine=o.engine;
        if (!hull || (!hull.integrated_drive && !engine)) return {error:'Choose a ship and a compatible engine.'};
        const exp=nonnegative(o.expansions), tanks=nonnegative(o.tanks), d=nonnegative(o.distance);
        if (![exp,tanks].every(Number.isInteger) || exp+tanks>(hull.utility_slots||0) || (tanks && !hull.fuel_slots))
            return {error:'The utility fittings exceed this hull\'s slots or fuel compatibility.'};
        if (!hull.integrated_drive && engine.tier>hull.tier) return {error:'The engine tier cannot exceed the ship tier.'};
        const fit = hull.integrated_drive ? 1 : tierPenalty(hull.tier, engine.tier);
        const fitting = (1 + .5*exp*.95**R('Heavy Hauler')) * (1 + .1*tanks);
        const base = (hull.integrated_drive || engine.seconds_per_distance) * (hull.integrated_drive ? 1 : hull.travel_multiplier || 1) / fit * fitting;
        const normal = base / (1 + .025*R('Piloting'));
        const tune = rank(o.tuning), remaining=clamp(o.remaining,0,tune*1000), tunedDistance=tune?Math.min(d,remaining):0;
        const regularSeconds = Math.ceil(tunedDistance*normal/(1+tuningBonuses[tune]) + (d-tunedDistance)*normal);
        if (o.mode==='slingshot') {
            const maxDistance=hull.slingshot_limit, acceleration=finite(o.acceleration,5);
            // q4 selects a server-provided base field. An explicit in-game value takes precedence.
            const slingshotBase = nonnegative(o.slingshotBase) || base;
            const allowed=[{boost:5,coins:1,min:0},{boost:7.5,coins:3,min:60},{boost:10,coins:6,min:120}];
            const chosen=allowed.find(x=>x.boost===acceleration && slingshotBase>x.min);
            if(!chosen) return {error:'This acceleration is not available at the selected Slingshot base time.'};
            if(d>maxDistance) return {error:`The selected route exceeds the T${hull.tier} Slingshot limit of ${maxDistance}. Choose a shorter Slingshot-to-Slingshot leg.`};
            const seconds=d?Math.max(1,Math.ceil(Math.ceil(d*slingshotBase)/acceleration)):0;
            return {seconds, regularSeconds, queueSeconds:nonnegative(o.queueSeconds), totalSeconds:seconds+nonnegative(o.queueSeconds),
                normal,base:slingshotBase,fit,maxDistance,clicks:d?1:0,coins:d?chosen.coins:0,mode:'slingshot',estimatedBase:!nonnegative(o.slingshotBase)};
        }
        return {seconds:regularSeconds,totalSeconds:regularSeconds,normal,base,fit,maxDistance:hull.travel_limit,
            clicks:Math.ceil(d/hull.travel_limit),tunedDistance,remaining:Math.max(0,remaining-tunedDistance),mode:'engine'};
    }
    function fleet(rows, specs, miningRate, distance, R = ()=>0, cargo = Infinity) {
        const d=nonnegative(distance), rate=nonnegative(miningRate);
        const drones=rows.map(row=>{
            const s=specs.find(x=>x.name===row.name); if(!s)return null;
            const fuel=s.fuel_m3_per_distance*.98**R('Drone Fuel Efficiency');
            const speed=s.seconds_per_distance/(1+.025*R('Drone Operator'));
            const capacity=s.cargo_m3*(1+.04*R('Drone Logistics'));
            return {name:s.name,tier:s.tier,qty:Math.floor(nonnegative(row.qty)),cap:capacity,spd:speed,fuel,
                range:fuel?s.tank_m3/(2*fuel):Infinity,canLoad:capacity<=cargo+1e-9};
        }).filter(x=>x&&x.qty>0);
        const eligible=drones.filter(x=>x.canLoad && d<=x.range+1e-9);
        const haul=d===0?(eligible.length?Infinity:0):eligible.reduce((sum,x)=>sum+x.qty*x.cap/(2*d*x.spd),0);
        let max=0;
        for(const range of drones.filter(x=>x.canLoad).map(x=>x.range)) {
            const bound=drones.filter(x=>x.canLoad&&x.range>=range-1e-9).reduce((sum,x)=>sum+x.qty*x.cap/(2*x.spd),0)/Math.max(rate,1e-15);
            max=Math.max(max,Math.min(range,bound));
        }
        const maxFuelPerHour=d?eligible.reduce((sum,x)=>sum+x.qty*x.fuel/x.spd*3600,0):0;
        return {ds:drones,eligible,haul,max,output:Math.min(rate,haul),maxFuelPerHour,fuel:maxFuelPerHour};
    }
    /** Event model of one uniform ore stream and full-load round trips.
     * Drones start aboard; fuel and station storage are assumed available.
     * Tracks tuning depletion using extracted ore, not purified cargo.
     * Server tick timing, dust mixtures and cargo-slot packing are not modeled.
     */
    function simulateMining(o) {
        const horizon=clamp(o.seconds,0,7*86400),capacity=nonnegative(o.cargo);
        if(!capacity)return {error:'Cargo capacity must be positive.'};
        const baseRate=nonnegative(o.baseRate),ratio=clamp(o.retained ?? 1,0.000001,1);
        const tr=rank(o.tuning),factor=1+tuningBonuses[tr];
        let remaining=clamp(o.remaining,0,tr*10000),cargo=clamp(o.initialCargo,0,capacity),t=0;
        let mined=0,delivered=0,loaded=0,fuel=0,firstFull=null,paused=0,loops=0;
        const drones=[];
        for(const spec of o.fleet?.eligible||[])for(let i=0;i<Math.min(spec.qty,100);i++)drones.push({...spec,ready:0,delivery:Infinity,load:0});
        const distance=nonnegative(o.distance),EPS=1e-8;
        if(distance===0&&drones.length) {
            const boosted=tr?Math.min(remaining,baseRate*factor*horizon):0;
            const tBoost=baseRate?boosted/(baseRate*factor):0;
            mined=boosted+baseRate*Math.max(0,horizon-tBoost);
            return {mined,loaded:mined*ratio+cargo,delivered:mined*ratio+cargo,cargo:0,fuel:0,firstFull:null,paused:0,remaining:Math.max(0,remaining-boosted),complete:true,seconds:horizon};
        }
        while(t<horizon-EPS&&loops++<100000) {
            for(const d of drones) {
                if(d.delivery<=t+EPS){delivered+=d.load;d.load=0;d.delivery=Infinity;}
                if(d.ready<=t+EPS && cargo+EPS>=d.cap) {
                    cargo=Math.max(0,cargo-d.cap);loaded+=d.cap;fuel+=2*distance*d.fuel;
                    d.load=d.cap;d.delivery=t+distance*d.spd;d.ready=t+2*distance*d.spd;
                }
            }
            const full=cargo>=capacity-EPS;
            if(full && firstFull===null)firstFull=t;
            const rawRate=baseRate*(tr&&remaining>EPS?factor:1),rate=full?0:rawRate*ratio;
            let next=horizon;
            for(const d of drones){if(d.ready>t+EPS)next=Math.min(next,d.ready);if(d.delivery>t+EPS)next=Math.min(next,d.delivery);}
            if(rate>0) {
                next=Math.min(next,t+(capacity-cargo)/rate);
                for(const d of drones)if(d.ready<=t+EPS&&d.cap>cargo+EPS)next=Math.min(next,t+(d.cap-cargo)/rate);
                if(tr&&remaining>EPS)next=Math.min(next,t+remaining/rawRate);
            }
            const dt=Math.max(0,next-t);
            if(dt<EPS) {t=Math.min(horizon,t+1e-7);continue;}
            if(rate>0){const raw=Math.min(rawRate*dt,(capacity-cargo)/ratio);mined+=raw;cargo=Math.min(capacity,cargo+raw*ratio);if(tr&&remaining>0)remaining=Math.max(0,remaining-raw);}
            else if(full)paused+=dt;
            t=next;
        }
        for(const d of drones)if(d.delivery<=horizon+1e-8)delivered+=d.load;
        if(firstFull===null&&cargo>=capacity-1e-8)firstFull=t;
        return {mined,loaded,delivered,cargo,fuel,firstFull,paused,remaining,complete:loops<100000,seconds:t};
    }
    function market(gross, negotiatorRank=0) {
        gross=cents(nonnegative(gross)); const fraction=.01*.98**nonnegative(negotiatorRank);
        const listing=cents(gross*fraction), sale=cents(gross*fraction);
        return {gross,listing,sale,net:cents(gross-listing-sale),fraction};
    }
    function breakEven(cost, negotiatorRank=0) {
        let value=Math.ceil(nonnegative(cost)/(1-.02*.98**nonnegative(negotiatorRank))*100)/100;
        for(let i=0;i<5&&market(value,negotiatorRank).net+1e-8<cost;i++)value=cents(value+.01);
        return value;
    }
    function recovery(materials, scrapRank) {
        const percent=Math.min(75,30+Math.floor(nonnegative(scrapRank)));
        return {percent,materials:Object.fromEntries(Object.entries(materials).map(([k,v])=>[k,Math.floor(Math.round(v*100)*percent/100)/100]))};
    }
    function upgrade(oldMaterials,newMaterials,scrapRank) {
        const recovered=recovery(oldMaterials,scrapRank),needed={...newMaterials},deductions={},leftovers={};
        for(const [name,amount] of Object.entries(recovered.materials)) {
            const used=Math.min(needed[name]||0,amount);deductions[name]=used;
            if(used)needed[name]=cents(needed[name]-used);
            if(amount>used)leftovers[name]=cents(amount-used);
        }
        return {...recovered,needed,deductions,leftovers};
    }
    root.OrefarerMath={crystals,purifier,tuning,travel,fleet,simulateMining,market,breakEven,recovery,upgrade,tuningRoll,cartridgeRecovery,specializationCarryover,tierPenalty,tuningBonuses,rollChances,cents};
    if(typeof module!=='undefined'&&module.exports)module.exports=root.OrefarerMath;
})(typeof window==='undefined'?globalThis:window);
