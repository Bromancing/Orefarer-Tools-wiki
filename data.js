/* Generated from data.json by build.mjs. */
window.OREFARER_DATA = {
  "version": "0.8.10",
  "currency": "c",
  "units": {
    "raw_refined": "m3",
    "printed_fabricated": "items"
  },
  "resources": [
    "Carbon",
    "Copper",
    "Gold",
    "Ice",
    "Iron",
    "Nickel",
    "Silicon",
    "Silver",
    "Tin",
    "Titanium",
    "Uranium"
  ],
  "refining": {
    "products": {
      "Liquid Hydrogen": {
        "inputs": {
          "Water": 5
        },
        "output": 1,
        "seconds": 50
      },
      "Methane": {
        "inputs": {
          "Water": 1.9,
          "Carbon": 0.29
        },
        "output": 2,
        "seconds": 60
      },
      "Steel": {
        "inputs": {
          "Iron": 1,
          "Carbon": 0.2
        },
        "output": 0.4,
        "seconds": 12
      },
      "Titanium Steel": {
        "inputs": {
          "Iron": 1,
          "Carbon": 0.3,
          "Titanium": 0.3
        },
        "output": 0.4,
        "seconds": 12
      }
    }
  },
  "printing": [
    {
      "name": "T1 Ship Design Package",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Iron": 2,
        "Copper": 1,
        "Silicon": 2,
        "Carbon": 1
      },
      "listing_limit_c": 2771.25
    },
    {
      "name": "T2 Ship Design Package",
      "base_seconds": 1440,
      "base_fee_c": 24,
      "inputs_m3": {
        "Steel": 6,
        "Copper": 6,
        "Silicon": 8,
        "Silver": 4
      },
      "listing_limit_c": 19082.5
    },
    {
      "name": "T3 Ship Design Package",
      "base_seconds": 5760,
      "base_fee_c": 96,
      "inputs_m3": {
        "Titanium Steel": 24,
        "Copper": 24,
        "Silicon": 32,
        "Gold": 16
      },
      "listing_limit_c": 125416
    },
    {
      "name": "T4 Ship Design Package",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_m3": {
        "Titanium Steel": 60,
        "Silicarb": 60,
        "Bronze": 40,
        "Invar": 24,
        "Cupronickel": 24,
        "Silicon": 24,
        "Gold": 8
      },
      "listing_limit_c": 312902
    },
    {
      "name": "T1 Drone Design Package",
      "base_seconds": 120,
      "base_fee_c": 2,
      "inputs_m3": {
        "Copper": 1,
        "Silicon": 1
      },
      "listing_limit_c": 945
    },
    {
      "name": "T2 Drone Design Package",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Steel": 1,
        "Copper": 2,
        "Silicon": 2,
        "Silver": 1
      },
      "listing_limit_c": 4415.25
    },
    {
      "name": "T3 Drone Design Package",
      "base_seconds": 1440,
      "base_fee_c": 24,
      "inputs_m3": {
        "Titanium Steel": 6,
        "Copper": 6,
        "Silicon": 8,
        "Gold": 4
      },
      "listing_limit_c": 31354
    },
    {
      "name": "T4 Drone Design Package",
      "base_seconds": 3600,
      "base_fee_c": 60,
      "inputs_m3": {
        "Titanium Steel": 15,
        "Silicarb": 15,
        "Bronze": 10,
        "Invar": 6,
        "Cupronickel": 6,
        "Silicon": 6,
        "Gold": 2
      },
      "listing_limit_c": 78225.5
    },
    {
      "name": "Heat Exchanger",
      "base_seconds": 480,
      "base_fee_c": 8,
      "inputs_m3": {
        "Cupronickel": 4,
        "Copper": 2,
        "Titanium": 2
      },
      "listing_limit_c": 7360
    },
    {
      "name": "Power Regulator",
      "base_seconds": 420,
      "base_fee_c": 7,
      "inputs_m3": {
        "Invar": 3,
        "Copper": 2,
        "Silicon": 2
      },
      "listing_limit_c": 4548
    },
    {
      "name": "Silicarb Casing",
      "requiredSkill": "printer",
      "requiredLevel": 20,
      "base_seconds": 480,
      "base_fee_c": 8,
      "inputs_m3": {
        "Silicarb": 6,
        "Titanium": 2
      },
      "listing_limit_c": 6710
    },
    {
      "name": "Precision Servo",
      "requiredSkill": "printer",
      "requiredLevel": 20,
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Bronze": 3,
        "Invar": 2,
        "Copper": 1
      },
      "listing_limit_c": 6785
    },
    {
      "name": "Drone Drive Assembly",
      "requiredSkill": "printer",
      "requiredLevel": 20,
      "base_seconds": 420,
      "base_fee_c": 7,
      "inputs_m3": {
        "Cupronickel": 3,
        "Titanium": 2,
        "Silicon": 1,
        "Carbon": 1
      },
      "listing_limit_c": 6397
    },
    {
      "name": "Silver Coin",
      "base_seconds": 300,
      "base_fee_c": 5,
      "inputs_m3": {
        "Silver": 5
      },
      "listing_limit_c": 6901.25
    },
    {
      "name": "Magnetic Pulse Coil",
      "base_seconds": 540,
      "base_fee_c": 9,
      "inputs_m3": {
        "Copper": 4,
        "Titanium": 3,
        "Silicon": 2
      },
      "listing_limit_c": 5468.25
    },
    {
      "name": "Liquid Hydrogen Cartridge",
      "base_seconds": 330,
      "base_fee_c": 5.5,
      "inputs_m3": {
        "Liquid Hydrogen": 10,
        "Carbon": 1
      },
      "listing_limit_c": 5041
    },
    {
      "name": "Nuclear Fuel Cartridge",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Uranium": 1,
        "Carbon": 1
      },
      "listing_limit_c": 7255.25
    },
    {
      "name": "Carbon Fiber Hull Frame",
      "base_seconds": 600,
      "base_fee_c": 10,
      "inputs_m3": {
        "Titanium": 4,
        "Carbon": 6
      },
      "listing_limit_c": 7009
    },
    {
      "name": "Structural Frame",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Iron": 6
      },
      "listing_limit_c": 2248.5
    },
    {
      "name": "Steel Frame",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Steel": 6
      },
      "listing_limit_c": 6870
    },
    {
      "name": "Titanium Steel Frame",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Titanium Steel": 6
      },
      "listing_limit_c": 11482.5
    },
    {
      "name": "Wiring Bundle",
      "base_seconds": 180,
      "base_fee_c": 3,
      "inputs_m3": {
        "Copper": 3
      },
      "listing_limit_c": 1302.75
    },
    {
      "name": "Hull Panel",
      "base_seconds": 600,
      "base_fee_c": 10,
      "inputs_m3": {
        "Iron": 8,
        "Carbon": 2
      },
      "listing_limit_c": 4130
    },
    {
      "name": "Circuit Board",
      "base_seconds": 180,
      "base_fee_c": 3,
      "inputs_m3": {
        "Silicon": 2,
        "Copper": 1
      },
      "listing_limit_c": 1455.75
    },
    {
      "name": "Silver-plated Circuit Board",
      "base_seconds": 480,
      "base_fee_c": 8,
      "inputs_m3": {
        "Silicon": 4,
        "Copper": 2,
        "Silver": 2
      },
      "listing_limit_c": 5672
    },
    {
      "name": "Gold-plated Circuit Board",
      "base_seconds": 480,
      "base_fee_c": 8,
      "inputs_m3": {
        "Silicon": 4,
        "Copper": 2,
        "Gold": 2
      },
      "listing_limit_c": 9501.5
    },
    {
      "name": "Heat Sink",
      "base_seconds": 240,
      "base_fee_c": 4,
      "inputs_m3": {
        "Iron": 2,
        "Copper": 2
      },
      "listing_limit_c": 1618
    },
    {
      "name": "Composite Panel",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Carbon": 4,
        "Iron": 2
      },
      "listing_limit_c": 3013.5
    },
    {
      "name": "Titanium Brace",
      "base_seconds": 240,
      "base_fee_c": 4,
      "inputs_m3": {
        "Titanium": 3,
        "Iron": 1
      },
      "listing_limit_c": 3084.5
    },
    {
      "name": "Actuator",
      "base_seconds": 240,
      "base_fee_c": 4,
      "inputs_m3": {
        "Iron": 2,
        "Copper": 1,
        "Carbon": 1
      },
      "listing_limit_c": 1749.75
    },
    {
      "name": "Pressure Vessel",
      "base_seconds": 360,
      "base_fee_c": 6,
      "inputs_m3": {
        "Iron": 4,
        "Titanium": 2
      },
      "listing_limit_c": 3305.5
    },
    {
      "name": "Sensor Array",
      "base_seconds": 150,
      "base_fee_c": 2.5,
      "inputs_m3": {
        "Silicon": 1,
        "Copper": 1,
        "Gold": 0.5
      },
      "listing_limit_c": 2592.5
    },
    {
      "name": "Ceramic Liner",
      "base_seconds": 300,
      "base_fee_c": 5,
      "inputs_m3": {
        "Silicon": 3,
        "Carbon": 2
      },
      "listing_limit_c": 2664.25
    },
    {
      "name": "Radiation Shield",
      "base_seconds": 480,
      "base_fee_c": 8,
      "inputs_m3": {
        "Iron": 3,
        "Titanium": 2,
        "Carbon": 3
      },
      "listing_limit_c": 4628.75
    },
    {
      "name": "Tin Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Copper": 9.5,
        "Silicon": 5,
        "Uranium": 0.5
      },
      "listing_limit_c": 9923.75
    },
    {
      "name": "Nickel Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Copper": 4,
        "Silicon": 3,
        "Iron": 7.5,
        "Uranium": 0.5
      },
      "listing_limit_c": 9324.5
    },
    {
      "name": "Iron Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Iron": 12,
        "Copper": 3
      },
      "listing_limit_c": 5799.75
    },
    {
      "name": "Copper Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Copper": 11,
        "Iron": 4
      },
      "listing_limit_c": 6275.75
    },
    {
      "name": "Silicon Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Silicon": 10,
        "Copper": 5
      },
      "listing_limit_c": 7278.75
    },
    {
      "name": "Carbon Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Carbon": 10,
        "Iron": 5
      },
      "listing_limit_c": 7533.75
    },
    {
      "name": "Titanium Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Titanium": 8,
        "Iron": 4,
        "Copper": 3
      },
      "listing_limit_c": 10027.75
    },
    {
      "name": "Silver Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Silver": 7,
        "Copper": 5,
        "Silicon": 3
      },
      "listing_limit_c": 13365.25
    },
    {
      "name": "Gold Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Gold": 7,
        "Copper": 5,
        "Silicon": 3
      },
      "listing_limit_c": 26768.5
    },
    {
      "name": "Uranium Laser Head",
      "base_seconds": 900,
      "base_fee_c": 15,
      "inputs_m3": {
        "Uranium": 6,
        "Silicon": 5,
        "Copper": 4
      },
      "listing_limit_c": 43226.25
    },
    {
      "name": "T4 Station Design Package",
      "base_seconds": 900,
      "base_fee_c": 50,
      "inputs_m3": {
        "Iron": 13.75,
        "Copper": 7.5,
        "Silicon": 5.75,
        "Silicarb": 5.5,
        "Titanium": 5.5,
        "Carbon": 4.5,
        "Cupronickel": 2.25,
        "Invar": 1.5,
        "Gold": 1.25,
        "Bronze": 1,
        "Titanium Steel": 0.75,
        "Steel": 0.5,
        "Silver": 0.25
      },
      "tier": 4,
      "description": "Printing fee estimated from 50 m³ input; listing cap not verified."
    },
    {
      "name": "T1 Fueled Engine Design Package",
      "tier": 1,
      "inputs_m3": {
        "Copper": 11,
        "Silicon": 11
      },
      "base_seconds": 660,
      "base_fee_c": 22,
      "description": "Fee estimated from input volume; listing cap not verified."
    },
    {
      "name": "T2 Fueled Engine Design Package",
      "tier": 2,
      "inputs_m3": {
        "Steel": 11,
        "Copper": 22,
        "Silicon": 22,
        "Silver": 11,
        "Tin": 5,
        "Nickel": 5
      },
      "base_seconds": 2280,
      "base_fee_c": 76,
      "description": "Fee estimated from input volume; listing cap not verified."
    },
    {
      "name": "T3 Fueled Engine Design Package",
      "tier": 3,
      "inputs_m3": {
        "Titanium Steel": 51,
        "Copper": 51,
        "Silicon": 67,
        "Gold": 34,
        "Tin": 10,
        "Nickel": 10
      },
      "base_seconds": 6690,
      "base_fee_c": 223,
      "description": "Fee estimated from input volume; listing cap not verified."
    },
    {
      "name": "T4 Fueled Engine Design Package",
      "tier": 4,
      "inputs_m3": {
        "Titanium Steel": 107,
        "Silicarb": 107,
        "Bronze": 72,
        "Invar": 43,
        "Cupronickel": 43,
        "Silicon": 43,
        "Gold": 15,
        "Tin": 20,
        "Nickel": 20
      },
      "base_seconds": 14100,
      "base_fee_c": 470,
      "description": "Fee estimated from input volume; listing cap not verified."
    }
  ],
  "ships": [
    {
      "name": "Atlas I",
      "category": "Ships",
      "tier": 1,
      "description": "A cargo hauler with three utility slots. Fit Cargo Expansions to carry more in each cargo slot.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 50,
      "cargo_slots": 6,
      "slot_depth_m3": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 3,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Iron": 80,
        "Copper": 40,
        "Silicon": 20,
        "Carbon": 40
      },
      "construction_items": {}
    },
    {
      "name": "Boomerang",
      "category": "Drones",
      "tier": 1,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 30s per distance.",
      "remote_only": true,
      "integrated_drive": 30,
      "travel_multiplier": 1,
      "travel_limit": 50,
      "cargo_slots": 1,
      "slot_depth_m3": 200,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 6,
      "construction_materials_m3": {
        "Iron": 100,
        "Copper": 20,
        "Titanium": 50,
        "Silicon": 25,
        "Carbon": 100
      },
      "construction_items": {}
    },
    {
      "name": "Dart I",
      "category": "Ships",
      "tier": 1,
      "description": "A light mining ship with an integrated engine, one 50 m³ cargo slot and one mining laser mount.",
      "remote_only": false,
      "integrated_drive": 15,
      "travel_multiplier": 1,
      "travel_limit": 50,
      "cargo_slots": 1,
      "slot_depth_m3": 50,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 9,
      "construction_materials_m3": {
        "Iron": 150,
        "Copper": 30,
        "Titanium": 75,
        "Silicon": 37.5,
        "Carbon": 150
      },
      "construction_items": {}
    },
    {
      "name": "Delver I",
      "category": "Ships",
      "tier": 1,
      "description": "A basic mining ship that can equip one mining laser of your choice.",
      "remote_only": false,
      "travel_multiplier": 1,
      "travel_limit": 50,
      "cargo_slots": 6,
      "slot_depth_m3": 20,
      "mining_mounts": 1,
      "drone_bays": 1,
      "utility_slots": 1,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Iron": 80,
        "Copper": 40,
        "Silicon": 20,
        "Carbon": 40
      },
      "construction_items": {}
    },
    {
      "name": "Narwhal I",
      "category": "Ships",
      "tier": 1,
      "description": "A mining ship with a large ore hold. Equip one mining laser of your choice. Its hold carries raw ore, ice and packaged Wayfarers.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 50,
      "cargo_slots": 4,
      "slot_depth_m3": 200,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 1,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Iron": 80,
        "Copper": 40,
        "Silicon": 20,
        "Carbon": 40
      },
      "construction_items": {}
    },
    {
      "name": "Porter",
      "category": "Drones",
      "tier": 1,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 30s per distance.",
      "remote_only": true,
      "integrated_drive": 30,
      "travel_multiplier": 1,
      "travel_limit": 50,
      "cargo_slots": 1,
      "slot_depth_m3": 150,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 6,
      "construction_materials_m3": {
        "Iron": 100,
        "Copper": 20,
        "Titanium": 50,
        "Silicon": 25,
        "Carbon": 100
      },
      "construction_items": {}
    },
    {
      "name": "Wayfarer",
      "category": "Ships",
      "tier": 1,
      "description": "A single-seat ship for personal travel. Its built-in drive runs without fuel cartridges. It has no cargo hold.",
      "remote_only": false,
      "integrated_drive": 14,
      "travel_multiplier": 1,
      "travel_limit": 50,
      "cargo_slots": 0,
      "slot_depth_m3": 20,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 6,
      "construction_materials_m3": {
        "Iron": 100,
        "Copper": 20,
        "Titanium": 50,
        "Silicon": 25,
        "Carbon": 100
      },
      "construction_items": {}
    },
    {
      "name": "Atlas II",
      "category": "Ships",
      "tier": 2,
      "description": "A cargo hauler with three utility slots. Fit Cargo Expansions to carry more in each cargo slot.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 75,
      "cargo_slots": 8,
      "slot_depth_m3": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 3,
      "cartridge_capacity": 10,
      "construction_hours": 72,
      "construction_materials_m3": {
        "Iron": 720,
        "Copper": 360,
        "Silicon": 270,
        "Carbon": 270,
        "Titanium": 180,
        "Gold": 100
      },
      "construction_items": {}
    },
    {
      "name": "Boomerang II",
      "category": "Drones",
      "tier": 2,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 27.5s per distance.",
      "remote_only": true,
      "integrated_drive": 27.5,
      "travel_multiplier": 1,
      "travel_limit": 75,
      "cargo_slots": 1,
      "slot_depth_m3": 200,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 12,
      "construction_materials_m3": {
        "Iron": 200,
        "Copper": 40,
        "Titanium": 100,
        "Silicon": 50,
        "Carbon": 200,
        "Tin": 10,
        "Nickel": 20
      },
      "construction_items": {}
    },
    {
      "name": "Dart II",
      "category": "Ships",
      "tier": 2,
      "description": "A light mining ship with an integrated engine, one 50 m³ cargo slot and one mining laser mount.",
      "remote_only": false,
      "integrated_drive": 13.75,
      "travel_multiplier": 1,
      "travel_limit": 75,
      "cargo_slots": 1,
      "slot_depth_m3": 50,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 18,
      "construction_materials_m3": {
        "Iron": 300,
        "Copper": 60,
        "Titanium": 150,
        "Silicon": 75,
        "Carbon": 300
      },
      "construction_items": {}
    },
    {
      "name": "Delver II",
      "category": "Ships",
      "tier": 2,
      "description": "A basic mining ship that can equip one mining laser of your choice.",
      "remote_only": false,
      "travel_multiplier": 1,
      "travel_limit": 75,
      "cargo_slots": 8,
      "slot_depth_m3": 20,
      "mining_mounts": 1,
      "drone_bays": 1,
      "utility_slots": 1,
      "cartridge_capacity": 10,
      "construction_hours": 72,
      "construction_materials_m3": {
        "Iron": 720,
        "Copper": 360,
        "Silicon": 270,
        "Carbon": 270,
        "Titanium": 180,
        "Gold": 50
      },
      "construction_items": {}
    },
    {
      "name": "Narwhal II",
      "category": "Ships",
      "tier": 2,
      "description": "A mining ship with a large ore hold. Equip one mining laser of your choice. Its hold carries raw ore, ice and packaged Wayfarers.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 75,
      "cargo_slots": 4,
      "slot_depth_m3": 300,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 1,
      "cartridge_capacity": 10,
      "construction_hours": 72,
      "construction_materials_m3": {
        "Iron": 720,
        "Copper": 360,
        "Silicon": 270,
        "Carbon": 270,
        "Titanium": 180,
        "Gold": 50
      },
      "construction_items": {}
    },
    {
      "name": "Porter II",
      "category": "Drones",
      "tier": 2,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 27.5s per distance.",
      "remote_only": true,
      "integrated_drive": 27.5,
      "travel_multiplier": 1,
      "travel_limit": 75,
      "cargo_slots": 1,
      "slot_depth_m3": 150,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 12,
      "construction_materials_m3": {
        "Iron": 200,
        "Copper": 40,
        "Titanium": 100,
        "Silicon": 50,
        "Carbon": 200,
        "Tin": 10,
        "Nickel": 20
      },
      "construction_items": {}
    },
    {
      "name": "Wayfarer II",
      "category": "Ships",
      "tier": 2,
      "description": "A single-seat ship for personal travel. Its built-in drive runs without fuel cartridges. It has no cargo hold.",
      "remote_only": false,
      "integrated_drive": 12.75,
      "travel_multiplier": 1,
      "travel_limit": 75,
      "cargo_slots": 0,
      "slot_depth_m3": 20,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 12,
      "construction_materials_m3": {
        "Iron": 200,
        "Copper": 40,
        "Titanium": 100,
        "Silicon": 50,
        "Carbon": 200
      },
      "construction_items": {}
    },
    {
      "name": "Atlas III",
      "category": "Ships",
      "tier": 3,
      "description": "A cargo hauler with three utility slots. Fit Cargo Expansions to carry more in each cargo slot.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 100,
      "cargo_slots": 10,
      "slot_depth_m3": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 3,
      "cartridge_capacity": 15,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Iron": 2160,
        "Copper": 1080,
        "Silicon": 810,
        "Carbon": 810,
        "Titanium": 540,
        "Gold": 300
      },
      "construction_items": {}
    },
    {
      "name": "Boomerang III",
      "category": "Drones",
      "tier": 3,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 25s per distance.",
      "remote_only": true,
      "integrated_drive": 25,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 200,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Iron": 400,
        "Copper": 80,
        "Titanium": 200,
        "Silicon": 100,
        "Carbon": 400,
        "Tin": 20,
        "Nickel": 40
      },
      "construction_items": {}
    },
    {
      "name": "Dart III",
      "category": "Ships",
      "tier": 3,
      "description": "A light mining ship with an integrated engine, one 50 m³ cargo slot and one mining laser mount.",
      "remote_only": false,
      "integrated_drive": 12.5,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 50,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 36,
      "construction_materials_m3": {
        "Iron": 600,
        "Copper": 120,
        "Titanium": 300,
        "Silicon": 150,
        "Carbon": 600
      },
      "construction_items": {}
    },
    {
      "name": "Delver III",
      "category": "Ships",
      "tier": 3,
      "description": "A basic mining ship that can equip one mining laser of your choice.",
      "remote_only": false,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 10,
      "slot_depth_m3": 20,
      "mining_mounts": 1,
      "drone_bays": 1,
      "utility_slots": 1,
      "cartridge_capacity": 15,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Iron": 2160,
        "Copper": 1080,
        "Silicon": 810,
        "Carbon": 810,
        "Titanium": 540,
        "Gold": 150
      },
      "construction_items": {}
    },
    {
      "name": "Narwhal III",
      "category": "Ships",
      "tier": 3,
      "description": "A mining ship with a large ore hold. Equip one mining laser of your choice. Its hold carries raw ore, ice and packaged Wayfarers.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 100,
      "cargo_slots": 4,
      "slot_depth_m3": 400,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 1,
      "cartridge_capacity": 15,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Iron": 2160,
        "Copper": 1080,
        "Silicon": 810,
        "Carbon": 810,
        "Titanium": 540,
        "Gold": 150
      },
      "construction_items": {}
    },
    {
      "name": "Porter III",
      "category": "Drones",
      "tier": 3,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 25s per distance.",
      "remote_only": true,
      "integrated_drive": 25,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 150,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Iron": 400,
        "Copper": 80,
        "Titanium": 200,
        "Silicon": 100,
        "Carbon": 400,
        "Tin": 20,
        "Nickel": 40
      },
      "construction_items": {}
    },
    {
      "name": "Wayfarer III",
      "category": "Ships",
      "tier": 3,
      "description": "A single-seat ship for personal travel. Its built-in drive runs without fuel cartridges. It has no cargo hold.",
      "remote_only": false,
      "integrated_drive": 11.5,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 0,
      "slot_depth_m3": 20,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Iron": 400,
        "Copper": 80,
        "Titanium": 200,
        "Silicon": 100,
        "Carbon": 400
      },
      "construction_items": {}
    },
    {
      "name": "Atlas IV",
      "category": "Ships",
      "tier": 4,
      "description": "A cargo hauler with three utility slots. Fit Cargo Expansions to carry more in each cargo slot.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 100,
      "cargo_slots": 12,
      "slot_depth_m3": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 3,
      "cartridge_capacity": 20,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Silicarb": 1000,
        "Titanium Steel": 800,
        "Steel": 600,
        "Bronze": 300,
        "Cupronickel": 200,
        "Invar": 200,
        "Gold": 400,
        "Silver": 200
      },
      "construction_items": {}
    },
    {
      "name": "Boomerang IV",
      "category": "Drones",
      "tier": 4,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 22.5s per distance.",
      "remote_only": true,
      "integrated_drive": 22.5,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 200,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Silicarb": 200,
        "Titanium Steel": 160,
        "Steel": 120,
        "Bronze": 60,
        "Cupronickel": 40,
        "Invar": 40,
        "Gold": 40,
        "Silver": 40,
        "Tin": 40,
        "Nickel": 80
      },
      "construction_items": {}
    },
    {
      "name": "Dart IV",
      "category": "Ships",
      "tier": 4,
      "description": "A light mining ship with an integrated engine, one 50 m³ cargo slot and one mining laser mount.",
      "remote_only": false,
      "integrated_drive": 11.25,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 50,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 36,
      "construction_materials_m3": {
        "Silicarb": 300,
        "Titanium Steel": 240,
        "Steel": 180,
        "Bronze": 90,
        "Cupronickel": 60,
        "Invar": 60,
        "Gold": 60,
        "Silver": 60
      },
      "construction_items": {}
    },
    {
      "name": "Delver IV",
      "category": "Ships",
      "tier": 4,
      "description": "A basic mining ship that can equip one mining laser of your choice.",
      "remote_only": false,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 12,
      "slot_depth_m3": 20,
      "mining_mounts": 1,
      "drone_bays": 1,
      "utility_slots": 1,
      "cartridge_capacity": 20,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Silicarb": 1000,
        "Titanium Steel": 800,
        "Steel": 600,
        "Bronze": 300,
        "Cupronickel": 200,
        "Invar": 200,
        "Gold": 200,
        "Silver": 200
      },
      "construction_items": {}
    },
    {
      "name": "Deployable Refinery",
      "category": "Deployables",
      "tier": 4,
      "remote_only": true,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 48,
      "construction_materials_m3": {},
      "construction_items": {
        "T4 Station Design Package": 100
      },
      "description": "Adds a shared lane for standard refining recipes at half normal speed."
    },
    {
      "name": "Deployable Station",
      "category": "Deployables",
      "tier": 4,
      "remote_only": true,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 72,
      "construction_materials_m3": {},
      "construction_items": {
        "T4 Station Design Package": 300
      },
      "description": "Establishes a player station with 10,000 m³ of storage."
    },
    {
      "name": "Deployable Storage Unit",
      "category": "Deployables",
      "tier": 4,
      "remote_only": true,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 24,
      "construction_materials_m3": {},
      "construction_items": {
        "T4 Station Design Package": 100
      },
      "description": "Adds 10,000 m³ of storage to your station."
    },
    {
      "name": "Deployable Veyra Alloy Refinery",
      "category": "Deployables",
      "tier": 4,
      "remote_only": true,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 48,
      "construction_materials_m3": {},
      "construction_items": {
        "T4 Station Design Package": 100
      },
      "description": "Adds a shared lane for refining mined alloy ore at half normal speed."
    },
    {
      "name": "Narwhal IV",
      "category": "Ships",
      "tier": 4,
      "description": "A mining ship with a large ore hold. Equip one mining laser of your choice. Its hold carries raw ore, ice and packaged Wayfarers.",
      "remote_only": false,
      "travel_multiplier": 5,
      "travel_limit": 100,
      "cargo_slots": 4,
      "slot_depth_m3": 500,
      "mining_mounts": 1,
      "drone_bays": 0,
      "utility_slots": 1,
      "cartridge_capacity": 20,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Silicarb": 1000,
        "Titanium Steel": 800,
        "Steel": 600,
        "Bronze": 300,
        "Cupronickel": 200,
        "Invar": 200,
        "Gold": 200,
        "Silver": 200
      },
      "construction_items": {}
    },
    {
      "name": "Pioneer I",
      "category": "Ships",
      "tier": 4,
      "description": "A heavy transport for building and expanding player bases. Its dedicated cradle carries one module at a time. Deploy a station to establish a base, then bring additional modules to expand it.",
      "remote_only": false,
      "travel_multiplier": 10,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 1000,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 15,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Titanium Steel": 2000,
        "Silicarb": 1500,
        "Steel": 1000,
        "Invar": 600,
        "Bronze": 400,
        "Cupronickel": 300,
        "Gold": 200,
        "Silver": 200
      },
      "construction_items": {}
    },
    {
      "name": "Porter IV",
      "category": "Drones",
      "tier": 4,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 22.5s per distance.",
      "remote_only": true,
      "integrated_drive": 22.5,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 150,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Silicarb": 200,
        "Titanium Steel": 160,
        "Steel": 120,
        "Bronze": 60,
        "Cupronickel": 40,
        "Invar": 40,
        "Gold": 40,
        "Silver": 40,
        "Tin": 40,
        "Nickel": 80
      },
      "construction_items": {}
    },
    {
      "name": "Swarmkeeper I",
      "category": "Ships",
      "tier": 4,
      "description": "A mining carrier with a bay for two Bees. Fabricate and install them separately, then deploy them to mine asteroids and bring ore back to your ship. Each Bee can work a different asteroid while you pilot the carrier nearby.",
      "remote_only": false,
      "travel_multiplier": 7.5,
      "travel_limit": 100,
      "cargo_slots": 4,
      "slot_depth_m3": 1000,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 2,
      "cartridge_capacity": 15,
      "construction_hours": 168,
      "construction_materials_m3": {
        "Silicarb": 1500,
        "Titanium Steel": 1200,
        "Steel": 800,
        "Bronze": 400,
        "Cupronickel": 300,
        "Invar": 300,
        "Gold": 500,
        "Silver": 500
      },
      "construction_items": {}
    },
    {
      "name": "Tender I",
      "category": "Drones",
      "tier": 4,
      "description": "A reusable refueling drone. Launch it from a station to deliver up to five fuel cartridges to your active ship. It returns to the launch station with any cartridges your ship could not accept.",
      "remote_only": true,
      "integrated_drive": 30,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 1,
      "slot_depth_m3": 50,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 5,
      "construction_hours": 48,
      "construction_materials_m3": {
        "Silicarb": 250,
        "Titanium Steel": 200,
        "Cupronickel": 150,
        "Titanium": 100,
        "Silicon": 100,
        "Copper": 100,
        "Gold": 50,
        "Silver": 50
      },
      "construction_items": {}
    },
    {
      "name": "Wayfarer IV",
      "category": "Ships",
      "tier": 4,
      "description": "A single-seat ship for personal travel. Its built-in drive runs without fuel cartridges. It has no cargo hold.",
      "remote_only": false,
      "integrated_drive": 10.25,
      "travel_multiplier": 1,
      "travel_limit": 100,
      "cargo_slots": 0,
      "slot_depth_m3": 20,
      "mining_mounts": 0,
      "drone_bays": 0,
      "utility_slots": 0,
      "cartridge_capacity": 0,
      "construction_hours": 24,
      "construction_materials_m3": {
        "Silicarb": 200,
        "Titanium Steel": 160,
        "Steel": 120,
        "Bronze": 60,
        "Cupronickel": 40,
        "Invar": 40,
        "Gold": 40,
        "Silver": 40
      },
      "construction_items": {}
    }
  ],
  "mining_lasers": [
    {
      "name": "Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Steel at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Steel",
      "targets": [
        "Unrefined Steel"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Steel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Steel at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Steel",
      "targets": [
        "Unrefined Steel"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Steel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Steel at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Steel",
      "targets": [
        "Unrefined Steel"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Steel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Steel at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Steel",
      "targets": [
        "Unrefined Steel"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Steel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Steel at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Steel",
      "targets": [
        "Unrefined Steel"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Steel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Steel at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Steel",
      "targets": [
        "Unrefined Steel"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Titanium Steel",
      "targets": [
        "Unrefined Titanium Steel"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Titanium Steel",
      "targets": [
        "Unrefined Titanium Steel"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Titanium Steel",
      "targets": [
        "Unrefined Titanium Steel"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Titanium Steel",
      "targets": [
        "Unrefined Titanium Steel"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Titanium Steel",
      "targets": [
        "Unrefined Titanium Steel"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 324000,
      "base_fee_c": 5400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Titanium Steel",
      "targets": [
        "Unrefined Titanium Steel"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Bronze at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Bronze",
      "targets": [
        "Unrefined Bronze"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Bronze Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Bronze at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Bronze",
      "targets": [
        "Unrefined Bronze"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Bronze Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Bronze at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Bronze",
      "targets": [
        "Unrefined Bronze"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Bronze Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Bronze at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Bronze",
      "targets": [
        "Unrefined Bronze"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Bronze Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Bronze at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Bronze",
      "targets": [
        "Unrefined Bronze"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Bronze Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Bronze at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Bronze",
      "targets": [
        "Unrefined Bronze"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Cupronickel at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Cupronickel",
      "targets": [
        "Unrefined Cupronickel"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Cupronickel at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Cupronickel",
      "targets": [
        "Unrefined Cupronickel"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Cupronickel at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Cupronickel",
      "targets": [
        "Unrefined Cupronickel"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Cupronickel at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Cupronickel",
      "targets": [
        "Unrefined Cupronickel"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Cupronickel at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Cupronickel",
      "targets": [
        "Unrefined Cupronickel"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Cupronickel at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Cupronickel",
      "targets": [
        "Unrefined Cupronickel"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Invar at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Invar",
      "targets": [
        "Unrefined Invar"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Invar Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Invar at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Invar",
      "targets": [
        "Unrefined Invar"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Invar Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Invar at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Invar",
      "targets": [
        "Unrefined Invar"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Invar Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Invar at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Invar",
      "targets": [
        "Unrefined Invar"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Invar Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Invar at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Invar",
      "targets": [
        "Unrefined Invar"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 324000,
      "base_fee_c": 5400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Invar Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Invar at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Invar",
      "targets": [
        "Unrefined Invar"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Silicarb at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Silicarb",
      "targets": [
        "Unrefined Silicarb"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Silicarb Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Silicarb at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Silicarb",
      "targets": [
        "Unrefined Silicarb"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Silicarb Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Silicarb at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Unrefined Silicarb",
      "targets": [
        "Unrefined Silicarb"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Silicarb Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Silicarb at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Silicarb",
      "targets": [
        "Unrefined Silicarb"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Silicarb Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Silicarb at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Silicarb",
      "targets": [
        "Unrefined Silicarb"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Silicarb Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Silicarb at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Unrefined Silicarb",
      "targets": [
        "Unrefined Silicarb"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "Iron Mining Laser",
      "base_seconds": 3600,
      "base_fee_c": 60,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Heat Sink": 1,
        "Iron Laser Head": 1
      },
      "description": "T1 mining laser · Mines Iron and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Iron Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Heat Sink": 1,
        "Iron Laser Head": 1,
        "Pressure Vessel": 1,
        "Iron Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Iron and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Iron Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Iron Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Heat Sink": 1,
        "Iron Laser Head": 1,
        "Pressure Vessel": 1,
        "Iron Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Iron and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Iron Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Copper Mining Laser",
      "base_seconds": 4500,
      "base_fee_c": 75,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Copper Laser Head": 2
      },
      "description": "T1 mining laser · Mines Copper and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Copper Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 9000,
      "base_fee_c": 150,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Copper Laser Head": 2,
        "Pressure Vessel": 2,
        "Copper Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Copper and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Copper Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Copper Mining Laser",
      "base_seconds": 13500,
      "base_fee_c": 225,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Copper Laser Head": 2,
        "Pressure Vessel": 2,
        "Copper Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Copper and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Copper Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Silicon Mining Laser",
      "base_seconds": 5400,
      "base_fee_c": 90,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Silicon Laser Head": 2
      },
      "description": "T1 mining laser · Mines Silicon and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Silicon Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Silicon Laser Head": 2,
        "Pressure Vessel": 2,
        "Silicon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silicon and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Silicon Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Silicon Mining Laser",
      "base_seconds": 16200,
      "base_fee_c": 270,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Silicon Laser Head": 2,
        "Pressure Vessel": 2,
        "Silicon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silicon and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Silicon Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Carbon Mining Laser",
      "base_seconds": 5400,
      "base_fee_c": 90,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Carbon Laser Head": 2
      },
      "description": "T1 mining laser · Mines Carbon and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Carbon Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Carbon Laser Head": 2,
        "Pressure Vessel": 2,
        "Carbon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Carbon and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Carbon Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Carbon Mining Laser",
      "base_seconds": 16200,
      "base_fee_c": 270,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Carbon Laser Head": 2,
        "Pressure Vessel": 2,
        "Carbon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Carbon and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Carbon Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Titanium Mining Laser",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Titanium Laser Head": 2
      },
      "description": "T1 mining laser · Mines Titanium and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Titanium Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Titanium Laser Head": 2,
        "Pressure Vessel": 2,
        "Titanium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Titanium and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Titanium Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Titanium Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Titanium Laser Head": 2,
        "Pressure Vessel": 2,
        "Titanium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Titanium and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Titanium Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Silver Mining Laser",
      "base_seconds": 9000,
      "base_fee_c": 150,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Silver Laser Head": 3
      },
      "description": "T1 mining laser · Mines Silver and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Silver Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 18000,
      "base_fee_c": 300,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Silver Laser Head": 3,
        "Pressure Vessel": 3,
        "Silver Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silver and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Silver Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Silver Mining Laser",
      "base_seconds": 27000,
      "base_fee_c": 450,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Silver Laser Head": 3,
        "Pressure Vessel": 3,
        "Silver Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silver and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Silver Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Gold Mining Laser",
      "base_seconds": 9000,
      "base_fee_c": 150,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Gold Laser Head": 3
      },
      "description": "T1 mining laser · Mines Gold and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Gold Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 18000,
      "base_fee_c": 300,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Gold Laser Head": 3,
        "Pressure Vessel": 3,
        "Gold Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Gold and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Gold Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Gold Mining Laser",
      "base_seconds": 27000,
      "base_fee_c": 450,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Gold Laser Head": 3,
        "Pressure Vessel": 3,
        "Gold Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Gold and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Gold Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Uranium Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Uranium Laser Head": 3
      },
      "description": "T1 mining laser · Mines Uranium and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.1,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T1 Standard Uranium Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Uranium Laser Head": 3,
        "Pressure Vessel": 3,
        "Uranium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Uranium and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.11499999999999999,
      "fuel_cartridge_pct_per_min": 2.5,
      "previous_name": "T1 Fuel Uranium Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "Nuclear Uranium Mining Laser",
      "base_seconds": 32400,
      "base_fee_c": 540,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Uranium Laser Head": 3,
        "Pressure Vessel": 3,
        "Uranium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Uranium and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 1,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.13,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T1 Nuclear Uranium Mining Laser",
      "mining_level_required": 0
    },
    {
      "name": "T2 Iron Mining Laser",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Heat Sink": 2,
        "Iron Laser Head": 2,
        "Iron Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Iron and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Iron Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Heat Sink": 2,
        "Iron Laser Head": 2,
        "Pressure Vessel": 2,
        "T2 Iron Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Iron and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Iron Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Iron Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Heat Sink": 2,
        "Iron Laser Head": 2,
        "Pressure Vessel": 2,
        "T2 Iron Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Iron and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Copper Mining Laser",
      "base_seconds": 18000,
      "base_fee_c": 300,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Copper Laser Head": 3,
        "Copper Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Copper and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Copper Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Copper Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Copper Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Copper and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Copper Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Copper Mining Laser",
      "base_seconds": 54000,
      "base_fee_c": 900,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Copper Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Copper Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Copper and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Silicon Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Silicon Laser Head": 3,
        "Silicon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silicon and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Silicon Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Silicon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Silicon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silicon and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Silicon Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Silicon Mining Laser",
      "base_seconds": 64800,
      "base_fee_c": 1080,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Silicon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Silicon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silicon and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Carbon Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Carbon Laser Head": 3,
        "Carbon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Carbon and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Carbon Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Carbon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Carbon and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Carbon Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Carbon Mining Laser",
      "base_seconds": 64800,
      "base_fee_c": 1080,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Carbon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Carbon and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Titanium Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Titanium Laser Head": 4,
        "Titanium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Titanium and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Titanium Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Titanium Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Titanium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Titanium and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Titanium Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Titanium Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Titanium Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Titanium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Titanium and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Silver Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silver Laser Head": 5,
        "Silver Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silver and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Silver Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silver Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Silver Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silver and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Silver Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Silver Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silver Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Silver Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silver and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Gold Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Gold Laser Head": 5,
        "Gold Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Gold and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Gold Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Gold Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Gold Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Gold and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Gold Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Gold Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Gold Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Gold Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Gold and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Uranium Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Uranium Laser Head": 6,
        "Uranium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Uranium and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T2 Standard Uranium Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Uranium Laser Head": 6,
        "Pressure Vessel": 6,
        "T2 Uranium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Uranium and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "previous_name": "T2 Fuel Uranium Mining Laser",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Uranium Mining Laser",
      "base_seconds": 129600,
      "base_fee_c": 2160,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Uranium Laser Head": 6,
        "Pressure Vessel": 6,
        "T2 Uranium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Uranium and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Tin Mining Laser",
      "base_seconds": 25200,
      "base_fee_c": 420,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Tin Laser Head": 4
      },
      "description": "T2 mining laser · Mines Tin and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Tin Mining Laser",
      "base_seconds": 50400,
      "base_fee_c": 840,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Tin Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Tin Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Tin and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Tin Mining Laser",
      "base_seconds": 75600,
      "base_fee_c": 1260,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Tin Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Tin Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Tin and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T2 Nickel Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Nickel Laser Head": 4
      },
      "description": "T2 mining laser · Mines Nickel and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.15,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Nickel Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Nickel Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Nickel Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Nickel and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.1725,
      "fuel_cartridge_pct_per_min": 5,
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Nickel Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Nickel Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Nickel Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Nickel and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 2,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.195,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 10
    },
    {
      "name": "T3 Iron Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "T2 Iron Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Iron and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Iron Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Pressure Vessel": 3,
        "T3 Iron Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Iron and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Iron Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Iron Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Pressure Vessel": 3,
        "T3 Iron Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Iron and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Copper Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "T2 Copper Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Copper and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Copper Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Pressure Vessel": 4,
        "T3 Copper Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Copper and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Copper Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Copper Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Pressure Vessel": 4,
        "T3 Copper Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Copper and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Silicon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "T2 Silicon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silicon and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Silicon Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silicon and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Silicon Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Silicon Mining Laser",
      "base_seconds": 129600,
      "base_fee_c": 2160,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silicon and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Carbon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "T2 Carbon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Carbon and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Carbon Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Carbon and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Carbon Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Carbon Mining Laser",
      "base_seconds": 129600,
      "base_fee_c": 2160,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Carbon and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Titanium Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "T2 Titanium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Titanium and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Titanium Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Titanium and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Titanium Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Titanium Mining Laser",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Titanium and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Silver Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "T2 Silver Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silver and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Silver Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Silver Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silver and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Silver Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Silver Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Silver Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silver and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Gold Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "T2 Gold Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Gold and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Gold Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Gold Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Gold and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Gold Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Gold Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Gold Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Gold and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Uranium Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "T2 Uranium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Uranium and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "previous_name": "T3 Standard Uranium Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Pressure Vessel": 9,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Uranium and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "previous_name": "T3 Fuel Uranium Mining Laser",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Uranium Mining Laser",
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Pressure Vessel": 9,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Uranium and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Tin Mining Laser",
      "base_seconds": 50400,
      "base_fee_c": 840,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "T2 Tin Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Tin and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Tin Mining Laser",
      "base_seconds": 100800,
      "base_fee_c": 1680,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Tin Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Tin and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Tin Mining Laser",
      "base_seconds": 151200,
      "base_fee_c": 2520,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Tin Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Tin and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T3 Nickel Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "T2 Nickel Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Nickel and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.2,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Nickel Mining Laser",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Nickel Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Nickel and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.22999999999999998,
      "fuel_cartridge_pct_per_min": 7.5,
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Nickel Mining Laser",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Nickel Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Nickel and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 3,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.26,
      "fuel_cartridge_pct_per_min": 15,
      "mining_level_required": 20
    },
    {
      "name": "T4 Iron Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Iron Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Iron and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 3,
        "T4 Iron Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Iron and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Iron Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 3,
        "T4 Iron Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Iron and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Iron",
      "targets": [
        "Iron",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Copper Mining Laser",
      "base_seconds": 45000,
      "base_fee_c": 750,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Copper Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Copper and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 90000,
      "base_fee_c": 1500,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 4,
        "T4 Copper Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Copper and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Copper Mining Laser",
      "base_seconds": 135000,
      "base_fee_c": 2250,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 4,
        "T4 Copper Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Copper and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Copper",
      "targets": [
        "Copper",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Silicon Mining Laser",
      "base_seconds": 54000,
      "base_fee_c": 900,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silicon and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Silicon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silicon and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Silicon Mining Laser",
      "base_seconds": 162000,
      "base_fee_c": 2700,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Silicon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silicon and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Silicon",
      "targets": [
        "Silicon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Carbon Mining Laser",
      "base_seconds": 54000,
      "base_fee_c": 900,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Carbon and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Carbon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Carbon and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Carbon Mining Laser",
      "base_seconds": 162000,
      "base_fee_c": 2700,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Carbon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Carbon and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Carbon",
      "targets": [
        "Carbon",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Titanium Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Titanium and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Titanium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Titanium and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Titanium Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Titanium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Titanium and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Titanium",
      "targets": [
        "Titanium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Silver Mining Laser",
      "base_seconds": 90000,
      "base_fee_c": 1500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Silver Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silver and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 180000,
      "base_fee_c": 3000,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Silver Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silver and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Silver Mining Laser",
      "base_seconds": 270000,
      "base_fee_c": 4500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Silver Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silver and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Silver",
      "targets": [
        "Silver",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Gold Mining Laser",
      "base_seconds": 90000,
      "base_fee_c": 1500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Gold Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Gold and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 180000,
      "base_fee_c": 3000,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Gold Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Gold and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Gold Mining Laser",
      "base_seconds": 270000,
      "base_fee_c": 4500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Gold Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Gold and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Gold",
      "targets": [
        "Gold",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Uranium Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Uranium and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 9,
        "T4 Uranium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Uranium and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Uranium Mining Laser",
      "base_seconds": 324000,
      "base_fee_c": 5400,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 9,
        "T4 Uranium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Uranium and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Uranium",
      "targets": [
        "Uranium",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Tin Mining Laser",
      "base_seconds": 63000,
      "base_fee_c": 1050,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Tin Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Tin and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Tin Mining Laser",
      "base_seconds": 126000,
      "base_fee_c": 2100,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Tin Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Tin and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Tin Mining Laser",
      "base_seconds": 189000,
      "base_fee_c": 3150,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Tin Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Tin and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Tin",
      "targets": [
        "Tin",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nickel Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Nickel Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Nickel and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "Standard",
      "mining_rate_m3_s": 0.225,
      "fuel_cartridge_pct_per_min": 0,
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Nickel Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Nickel Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Nickel and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "fuel",
      "mining_rate_m3_s": 0.25875,
      "fuel_cartridge_pct_per_min": 10,
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Nickel Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Nickel Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Nickel and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "tier": 4,
      "ore": "Nickel",
      "targets": [
        "Nickel",
        "Ice"
      ],
      "variant": "nuclear",
      "mining_rate_m3_s": 0.29250000000000004,
      "fuel_cartridge_pct_per_min": 20,
      "mining_level_required": 30
    }
  ],
  "engines": [
    {
      "name": "T1 Engine 1",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Pressure Vessel": 1,
        "Heat Sink": 1
      },
      "description": "T1 engine · Moves your ship at 30 seconds per distance. Requires a T1 or higher ship.",
      "category": "Engines",
      "tier": 1,
      "seconds_per_distance": 30,
      "unfueled_seconds_per_distance": 30,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T1 Engine 2",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "T1 Engine 1": 1
      },
      "description": "T1 engine · Moves your ship at 27.5 seconds per distance. Requires a T1 or higher ship.",
      "category": "Engines",
      "tier": 1,
      "seconds_per_distance": 27.5,
      "unfueled_seconds_per_distance": 27.5,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T2 Engine 1",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Pressure Vessel": 2,
        "Heat Sink": 2,
        "Titanium Brace": 2,
        "Sensor Array": 2,
        "T1 Engine 2": 1
      },
      "description": "T2 engine · Moves your ship at 25 seconds per distance. Requires a T2 or higher ship.",
      "category": "Engines",
      "tier": 2,
      "seconds_per_distance": 25,
      "unfueled_seconds_per_distance": 25,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T2 Engine 2",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Pressure Vessel": 6,
        "Heat Sink": 6,
        "Titanium Brace": 6,
        "Sensor Array": 6,
        "T2 Engine 1": 1
      },
      "description": "T2 engine · Moves your ship at 22.5 seconds per distance. Requires a T2 or higher ship.",
      "category": "Engines",
      "tier": 2,
      "seconds_per_distance": 22.5,
      "unfueled_seconds_per_distance": 22.5,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T3 Engine 1",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "T2 Engine 2": 1
      },
      "description": "T3 engine · Moves your ship at 20 seconds per distance. Requires a T3 or higher ship.",
      "category": "Engines",
      "tier": 3,
      "seconds_per_distance": 20,
      "unfueled_seconds_per_distance": 20,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T3 Engine 2",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 9,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "T3 Engine 1": 1
      },
      "description": "T3 engine · Moves your ship at 17.5 seconds per distance. Requires a T3 or higher ship.",
      "category": "Engines",
      "tier": 3,
      "seconds_per_distance": 17.5,
      "unfueled_seconds_per_distance": 17.5,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T4 Engine 1",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Engine 2": 1
      },
      "description": "T4 engine · Moves your ship at 20 seconds per distance. Requires a T4 or higher ship.",
      "category": "Engines",
      "tier": 4,
      "seconds_per_distance": 20,
      "unfueled_seconds_per_distance": 20,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T4 Engine 2",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 9,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Engine 1": 1
      },
      "description": "T4 engine · Moves your ship at 17.5 seconds per distance. Requires a T4 or higher ship.",
      "category": "Engines",
      "tier": 4,
      "seconds_per_distance": 17.5,
      "unfueled_seconds_per_distance": 17.5,
      "cartridge_pct_per_distance": 0
    },
    {
      "name": "T1 Fuel Powered Engine",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "Ceramic Liner": 2,
        "Sensor Array": 1,
        "T1 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 25 s/distance fueled, 30 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines",
      "tier": 1,
      "seconds_per_distance": 25,
      "unfueled_seconds_per_distance": 30,
      "cartridge_pct_per_distance": 1,
      "cartridge": "Liquid Hydrogen Cartridge"
    },
    {
      "name": "T2 Fuel Powered Engine",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Pressure Vessel": 6,
        "Heat Sink": 6,
        "Titanium Brace": 6,
        "Sensor Array": 8,
        "Ceramic Liner": 4,
        "T2 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 20 s/distance fueled, 25 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines",
      "tier": 2,
      "seconds_per_distance": 20,
      "unfueled_seconds_per_distance": 25,
      "cartridge_pct_per_distance": 1,
      "cartridge": "Liquid Hydrogen Cartridge"
    },
    {
      "name": "T3 Fuel Powered Engine",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 12,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Ceramic Liner": 6,
        "T3 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 15 s/distance fueled, 20 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines",
      "tier": 3,
      "seconds_per_distance": 15,
      "unfueled_seconds_per_distance": 20,
      "cartridge_pct_per_distance": 1,
      "cartridge": "Liquid Hydrogen Cartridge"
    },
    {
      "name": "T4 Fuel Powered Engine",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 12,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Ceramic Liner": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 15 s/distance fueled, 20 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines",
      "tier": 4,
      "seconds_per_distance": 15,
      "unfueled_seconds_per_distance": 20,
      "cartridge_pct_per_distance": 1,
      "cartridge": "Liquid Hydrogen Cartridge"
    },
    {
      "name": "T4 Nuclear Powered Engine",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 12,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Ceramic Liner": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Engine 1": 1
      },
      "description": "Consumes 1% of a Nuclear Fuel Cartridge per distance: 15 s/distance fueled, 20 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines",
      "tier": 4,
      "seconds_per_distance": 15,
      "unfueled_seconds_per_distance": 20,
      "cartridge_pct_per_distance": 1,
      "cartridge": "Nuclear Fuel Cartridge"
    }
  ],
  "stations": [
    {
      "name": "Anchor Titanium Outpost",
      "coordinates": [
        7,
        -56
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Titanium",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Bastion Iron Outpost",
      "coordinates": [
        56,
        -15
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Iron",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Beacon Refining Outpost",
      "coordinates": [
        -8,
        -13
      ],
      "facilities": [
        "Refining",
        "Printing",
        "Fabrication"
      ]
    },
    {
      "name": "Binary Compass Point",
      "coordinates": [
        0,
        -25
      ],
      "facilities": [
        "Refining",
        "Printing",
        "Fabrication",
        "Contracts",
        "Market",
        "Shipyard"
      ]
    },
    {
      "name": "Celestial Crown Iron Outpost",
      "coordinates": [
        137,
        -47
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Iron",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Citadel Copper Outpost",
      "coordinates": [
        -48,
        -18
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Copper",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Compass Storage Outpost",
      "coordinates": [
        -37,
        46
      ],
      "facilities": []
    },
    {
      "name": "Crown Carbon Outpost",
      "coordinates": [
        79,
        -83
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Carbon",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Directorate HQ",
      "coordinates": [
        0,
        0
      ],
      "facilities": [
        "Refining",
        "Printing",
        "Fabrication",
        "Contracts",
        "Market",
        "Shipyard"
      ]
    },
    {
      "name": "Frontier Storage Outpost",
      "coordinates": [
        8,
        -39
      ],
      "facilities": []
    },
    {
      "name": "Hyperion Forge Copper Outpost",
      "coordinates": [
        53,
        -79
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Copper",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Infrared Frontier Copper Outpost",
      "coordinates": [
        -54,
        14
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Copper",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Infrared Traverse Silver Outpost",
      "coordinates": [
        -80,
        21
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Silver",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Meridian Storage Outpost",
      "coordinates": [
        -33,
        -27
      ],
      "facilities": []
    },
    {
      "name": "Meridian Storage Outpost II",
      "coordinates": [
        93,
        -95
      ],
      "facilities": [
        "Refining"
      ]
    },
    {
      "name": "Nebula Bastion Refining Outpost",
      "coordinates": [
        8,
        8
      ],
      "facilities": [
        "Refining",
        "Printing",
        "Fabrication"
      ]
    },
    {
      "name": "Neutron Confluence Iron Outpost",
      "coordinates": [
        -21,
        46
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Iron",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Nova Spire Silver Outpost",
      "coordinates": [
        -90,
        -22
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Silver",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Plasma Anchor Copper Outpost",
      "coordinates": [
        49,
        23
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Copper",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Plasma Arc Storage Outpost",
      "coordinates": [
        -6,
        53
      ],
      "facilities": []
    },
    {
      "name": "Quantum Traverse Storage Outpost",
      "coordinates": [
        11,
        -19
      ],
      "facilities": [
        "Refining",
        "Printing"
      ]
    },
    {
      "name": "Relay Carbon Outpost",
      "coordinates": [
        45,
        82
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Carbon",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Solar Anchor Silicon Outpost",
      "coordinates": [
        16,
        52
      ],
      "facilities": [
        "Refining"
      ],
      "refining_specialty": "Silicon",
      "refining_speed_multiplier": 2
    },
    {
      "name": "Stellar Spire Storage Outpost",
      "coordinates": [
        -19,
        -33
      ],
      "facilities": []
    },
    {
      "name": "Traverse Refining Outpost",
      "coordinates": [
        -7,
        8
      ],
      "facilities": [
        "Refining",
        "Printing",
        "Fabrication"
      ]
    },
    {
      "name": "Veyra HQ",
      "coordinates": [
        98,
        12
      ],
      "facilities": [
        "Refining",
        "Printing",
        "Fabrication",
        "Contracts",
        "Market",
        "Shipyard"
      ]
    }
  ],
  "talent_definitions": [
    [
      "Piloting",
      "+2.5% ship flying speed per rank.",
      2.5,
      "percent",
      false
    ],
    [
      "Drone Operator",
      "+2.5% drone flying speed per rank.",
      2.5,
      "percent",
      false
    ],
    [
      "Iron Miner",
      "+2% Iron mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Copper Miner",
      "+2% Copper mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Silicon Miner",
      "+2% Silicon mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Carbon Miner",
      "+2% Carbon mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Tin Miner",
      "+2% Tin mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Titanium Miner",
      "+2% Titanium mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Nickel Miner",
      "+2% Nickel mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Silver Miner",
      "+2% Silver mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Gold Miner",
      "+2% Gold mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Uranium Miner",
      "+2% Uranium mining output per second per rank.",
      2,
      "percent",
      false
    ],
    [
      "Veyran Alloy Miner",
      "+2% mining output per second per rank for Steel, Titanium Steel, Bronze, Cupronickel, Invar and Silicarb.",
      2,
      "percent",
      false
    ],
    [
      "Refiner",
      "+2% refining processing speed per rank.",
      2,
      "percent",
      false
    ],
    [
      "Fabricator",
      "+2% fabrication processing speed per rank.",
      2,
      "percent",
      false
    ],
    [
      "Printer",
      "+2% component printing processing speed per rank.",
      2,
      "percent",
      false
    ],
    [
      "Shipwright",
      "+2% shipyard construction and scrapping processing speed per rank.",
      2,
      "percent",
      false
    ],
    [
      "Blueprint Engineer",
      "+2% blueprint copying, specialization and next-tier blueprint processing speed per rank.",
      2,
      "percent",
      false
    ],
    [
      "Scrap Handler",
      "+1 percentage point of ship scrapping recovery per rank, from 30% up to 75%. The recovery percentage is also the chance to recover its blueprint.",
      1,
      "percent",
      false
    ],
    [
      "Cargo Management",
      "+5% ship cargo capacity per rank.",
      5,
      "percent",
      false
    ],
    [
      "Wallet Capacity",
      "+2 capacity in your wallet per rank.",
      2,
      "coins",
      false
    ],
    [
      "Drone Logistics",
      "+4% drone carrying capacity per rank.",
      4,
      "percent",
      false
    ],
    [
      "Shuttle Packing",
      "+2% Porter and Boomerang cargo capacity per rank.",
      2,
      "percent",
      false
    ],
    [
      "Engine Efficiency",
      "Reduces powered engine fuel consumption by 2% per rank, compounded.",
      2,
      "percent",
      true
    ],
    [
      "Mining Fuel Efficiency",
      "Reduces powered mining laser fuel consumption by 2% per rank, compounded.",
      2,
      "percent",
      true
    ],
    [
      "Drone Fuel Efficiency",
      "Reduces hauling drone fuel consumption by 2% per rank, compounded.",
      2,
      "percent",
      true
    ],
    [
      "Shuttle Fuel Efficiency",
      "Reduces Porter, Boomerang and Tender fuel consumption by 2% per rank, compounded.",
      2,
      "percent",
      true
    ],
    [
      "Contract Negotiator",
      "+5% contract credit and product rewards per rank.",
      5,
      "percent",
      false
    ],
    [
      "Contract Specialist",
      "+1 personal contract slot per rank.",
      1,
      "slots",
      false
    ],
    [
      "Heavy Hauler",
      "Reduces the remaining cargo-expansion travel penalty by 5% per rank, compounded.",
      5,
      "percent",
      true
    ],
    [
      "Tetris Master",
      "+5% capacity in each private station-storage slot per rank.",
      5,
      "percent",
      false
    ],
    [
      "Industrialist",
      "Reduces refining, printing and fabrication service fees by 2% per rank, compounded.",
      2,
      "percent",
      true
    ],
    [
      "Marketeer",
      "+5 open market orders per station per rank.",
      5,
      "orders",
      false
    ],
    [
      "Market Negotiator",
      "Reduces market trade fees by 2% per rank, compounded.",
      2,
      "percent",
      true
    ]
  ],
  "character_defaults": {
    "skills": {
      "Captain": 0,
      "Drone Operator": 0,
      "Long Distance Traveler": 0
    },
    "talents": {
      "Piloting": 0,
      "Drone Operator": 0,
      "Iron Miner": 0,
      "Copper Miner": 0,
      "Silicon Miner": 0,
      "Carbon Miner": 0,
      "Tin Miner": 0,
      "Titanium Miner": 0,
      "Nickel Miner": 0,
      "Silver Miner": 0,
      "Gold Miner": 0,
      "Uranium Miner": 0,
      "Veyran Alloy Miner": 0,
      "Refiner": 0,
      "Fabricator": 0,
      "Printer": 0,
      "Shipwright": 0,
      "Blueprint Engineer": 0,
      "Scrap Handler": 0,
      "Cargo Management": 0,
      "Wallet Capacity": 0,
      "Drone Logistics": 0,
      "Shuttle Packing": 0,
      "Engine Efficiency": 0,
      "Mining Fuel Efficiency": 0,
      "Drone Fuel Efficiency": 0,
      "Shuttle Fuel Efficiency": 0,
      "Contract Negotiator": 0,
      "Contract Specialist": 0,
      "Heavy Hauler": 0,
      "Tetris Master": 0,
      "Industrialist": 0,
      "Marketeer": 0,
      "Market Negotiator": 0
    }
  },
  "fabrication_recipes": [
    {
      "name": "Power Core",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Silicarb Casing": 2,
        "Pressure Vessel": 2,
        "Radiation Shield": 2,
        "Heat Exchanger": 2,
        "Power Regulator": 1,
        "Precision Servo": 1,
        "Wiring Bundle": 2,
        "Gold-plated Circuit Board": 1
      },
      "description": "",
      "category": "Station equipment"
    },
    {
      "name": "Iron Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Iron Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Iron or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Copper Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Copper Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Copper or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Silicon Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Silicon or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Carbon Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Carbon or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Titanium Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Titanium or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Silver Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Silver Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Silver or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Gold Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Gold Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Gold or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Uranium Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Uranium or Ice at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Steel Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "Veyran Steel Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Unrefined Steel at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Titanium Steel Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Unrefined Titanium Steel at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Bronze Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "Veyran Bronze Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Unrefined Bronze at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Cupronickel Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Unrefined Cupronickel at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Invar Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "Veyran Invar Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Unrefined Invar at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Silicarb Bee",
      "faction": "Veyra",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Silicarb Casing": 4,
        "Titanium Steel Frame": 4,
        "Precision Servo": 4,
        "Drone Drive Assembly": 2,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 2,
        "Sensor Array": 2,
        "Veyran Silicarb Laser": 1
      },
      "description": "T4 mining drone for Swarmkeeper I. Mines Unrefined Silicarb at 0.15 m³/s and returns to the carrier to unload. Base cargo 75 m³ · Base travel time 60 seconds per distance. Flight uses 5% of one full Nuclear Fuel Cartridge per distance per Bee, drawn from the carrier’s Fuel slots. Mining uses no fuel.",
      "category": "Bees"
    },
    {
      "name": "Radar Assembly",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Structural Frame": 2,
        "Sensor Array": 3,
        "Circuit Board": 2,
        "Wiring Bundle": 2,
        "Radiation Shield": 1,
        "Heat Sink": 1,
        "Silver-plated Circuit Board": 1
      },
      "description": "",
      "category": "Station equipment"
    },
    {
      "name": "Orbital Camera Assembly",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Structural Frame": 2,
        "Sensor Array": 3,
        "Circuit Board": 2,
        "Wiring Bundle": 1,
        "Composite Panel": 1,
        "Actuator": 2,
        "Gold-plated Circuit Board": 1
      },
      "description": "",
      "category": "Station equipment"
    },
    {
      "name": "Radio Receiver",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Gold-plated Circuit Board": 2,
        "Structural Frame": 2,
        "Composite Panel": 2,
        "Sensor Array": 3,
        "Actuator": 1,
        "Wiring Bundle": 2
      },
      "description": "",
      "category": "Station equipment"
    },
    {
      "name": "Radio Transmitter",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Gold-plated Circuit Board": 2,
        "Structural Frame": 2,
        "Composite Panel": 1,
        "Magnetic Pulse Coil": 3,
        "Wiring Bundle": 2,
        "Heat Sink": 2
      },
      "description": "",
      "category": "Station equipment"
    },
    {
      "name": "Mobile Radar",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Ceramic Liner": 8,
        "Sensor Array": 10,
        "Radiation Shield": 6,
        "Nuclear Fuel Cartridge": 1,
        "Wiring Bundle": 8,
        "Circuit Board": 8,
        "Heat Sink": 4
      },
      "description": "Passively surveys your tile and its eight neighbors. Fits the Utility Slot on any compatible ship.",
      "category": "Utility Modules"
    },
    {
      "name": "Asteroid Survey Radar",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Ceramic Liner": 6,
        "Sensor Array": 8,
        "Radiation Shield": 5,
        "Nuclear Fuel Cartridge": 1,
        "Wiring Bundle": 6,
        "Circuit Board": 6,
        "Heat Sink": 3
      },
      "description": "Passively records the age of known asteroids on your tile and its eight neighbors. Fits the Utility Slot on any compatible ship.",
      "category": "Utility Modules"
    },
    {
      "name": "Disposable Delivery Drone",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Hull Panel": 1,
        "Circuit Board": 1,
        "Actuator": 1,
        "Heat Sink": 1
      },
      "description": "Single-use delivery drone · One 50 m³ cargo slot · 60 seconds per distance · 5 m³ Liquid Hydrogen or Methane tank · Uses 0.05 m³ per distance. 100 m³ packed · Unpack and deploy from Ships → Drones. Visible to every player in flight.",
      "category": "Drones"
    },
    {
      "name": "Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Steel at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Steel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Steel at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Steel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Steel at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Bronze at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Bronze Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Bronze at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Bronze Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Bronze at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Cupronickel at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Cupronickel at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Cupronickel at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Invar at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Invar Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Invar at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Pressure Vessel": 8,
        "Veyran Invar Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Invar at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3
      },
      "description": "T3 mining laser. Mines Unrefined Silicarb at 0.2 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Silicarb Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Silicarb at 0.23 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 6,
        "Veyran Silicarb Laser": 1
      },
      "description": "T3 mining laser. Mines Unrefined Silicarb at 0.26 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Iron Mining Laser",
      "base_seconds": 3600,
      "base_fee_c": 60,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Heat Sink": 1,
        "Iron Laser Head": 1
      },
      "description": "T1 mining laser · Mines Iron and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Heat Sink": 1,
        "Iron Laser Head": 1,
        "Pressure Vessel": 1,
        "Iron Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Iron and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Iron Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Heat Sink": 1,
        "Iron Laser Head": 1,
        "Pressure Vessel": 1,
        "Iron Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Iron and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Copper Mining Laser",
      "base_seconds": 4500,
      "base_fee_c": 75,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Copper Laser Head": 2
      },
      "description": "T1 mining laser · Mines Copper and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 9000,
      "base_fee_c": 150,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Copper Laser Head": 2,
        "Pressure Vessel": 2,
        "Copper Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Copper and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Copper Mining Laser",
      "base_seconds": 13500,
      "base_fee_c": 225,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Copper Laser Head": 2,
        "Pressure Vessel": 2,
        "Copper Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Copper and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Silicon Mining Laser",
      "base_seconds": 5400,
      "base_fee_c": 90,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Silicon Laser Head": 2
      },
      "description": "T1 mining laser · Mines Silicon and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Silicon Laser Head": 2,
        "Pressure Vessel": 2,
        "Silicon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silicon and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Silicon Mining Laser",
      "base_seconds": 16200,
      "base_fee_c": 270,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Silicon Laser Head": 2,
        "Pressure Vessel": 2,
        "Silicon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silicon and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Carbon Mining Laser",
      "base_seconds": 5400,
      "base_fee_c": 90,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Carbon Laser Head": 2
      },
      "description": "T1 mining laser · Mines Carbon and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Carbon Laser Head": 2,
        "Pressure Vessel": 2,
        "Carbon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Carbon and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Carbon Mining Laser",
      "base_seconds": 16200,
      "base_fee_c": 270,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Carbon Laser Head": 2,
        "Pressure Vessel": 2,
        "Carbon Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Carbon and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Titanium Mining Laser",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Titanium Laser Head": 2
      },
      "description": "T1 mining laser · Mines Titanium and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Titanium Laser Head": 2,
        "Pressure Vessel": 2,
        "Titanium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Titanium and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Titanium Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 2,
        "Wiring Bundle": 2,
        "Circuit Board": 2,
        "Heat Sink": 2,
        "Titanium Laser Head": 2,
        "Pressure Vessel": 2,
        "Titanium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Titanium and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Silver Mining Laser",
      "base_seconds": 9000,
      "base_fee_c": 150,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Silver Laser Head": 3
      },
      "description": "T1 mining laser · Mines Silver and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 18000,
      "base_fee_c": 300,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Silver Laser Head": 3,
        "Pressure Vessel": 3,
        "Silver Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silver and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Silver Mining Laser",
      "base_seconds": 27000,
      "base_fee_c": 450,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Silver Laser Head": 3,
        "Pressure Vessel": 3,
        "Silver Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Silver and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Gold Mining Laser",
      "base_seconds": 9000,
      "base_fee_c": 150,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Gold Laser Head": 3
      },
      "description": "T1 mining laser · Mines Gold and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 18000,
      "base_fee_c": 300,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Gold Laser Head": 3,
        "Pressure Vessel": 3,
        "Gold Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Gold and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Gold Mining Laser",
      "base_seconds": 27000,
      "base_fee_c": 450,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Gold Laser Head": 3,
        "Pressure Vessel": 3,
        "Gold Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Gold and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Uranium Mining Laser",
      "base_seconds": 10800,
      "base_fee_c": 180,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Uranium Laser Head": 3
      },
      "description": "T1 mining laser · Mines Uranium and Ice at 0.1 m³/s. Requires a T1 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Uranium Laser Head": 3,
        "Pressure Vessel": 3,
        "Uranium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Uranium and Ice at 0.115 m³/s. Requires a T1 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 2.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "Nuclear Uranium Mining Laser",
      "base_seconds": 32400,
      "base_fee_c": 540,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Heat Sink": 3,
        "Uranium Laser Head": 3,
        "Pressure Vessel": 3,
        "Uranium Mining Laser": 1
      },
      "description": "T1 mining laser · Mines Uranium and Ice at 0.13 m³/s. Requires a T1 or higher ship. Requires Nuclear Fuel Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T2 Iron Mining Laser",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Heat Sink": 2,
        "Iron Laser Head": 2,
        "Iron Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Iron and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Heat Sink": 2,
        "Iron Laser Head": 2,
        "Pressure Vessel": 2,
        "T2 Iron Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Iron and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Iron Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Heat Sink": 2,
        "Iron Laser Head": 2,
        "Pressure Vessel": 2,
        "T2 Iron Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Iron and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Copper Mining Laser",
      "base_seconds": 18000,
      "base_fee_c": 300,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Copper Laser Head": 3,
        "Copper Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Copper and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Copper Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Copper Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Copper and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Copper Mining Laser",
      "base_seconds": 54000,
      "base_fee_c": 900,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Copper Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Copper Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Copper and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Silicon Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Silicon Laser Head": 3,
        "Silicon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silicon and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Silicon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Silicon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silicon and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Silicon Mining Laser",
      "base_seconds": 64800,
      "base_fee_c": 1080,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Silicon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Silicon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silicon and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Carbon Mining Laser",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Carbon Laser Head": 3,
        "Carbon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Carbon and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Carbon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Carbon and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Carbon Mining Laser",
      "base_seconds": 64800,
      "base_fee_c": 1080,
      "inputs_items": {
        "Steel Frame": 3,
        "Wiring Bundle": 3,
        "Silver-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Carbon Laser Head": 3,
        "Pressure Vessel": 3,
        "T2 Carbon Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Carbon and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Titanium Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Titanium Laser Head": 4,
        "Titanium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Titanium and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Titanium Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Titanium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Titanium and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Titanium Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Titanium Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Titanium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Titanium and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Silver Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silver Laser Head": 5,
        "Silver Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silver and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silver Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Silver Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silver and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Silver Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silver Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Silver Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Silver and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Gold Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Gold Laser Head": 5,
        "Gold Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Gold and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Gold Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Gold Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Gold and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Gold Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Steel Frame": 5,
        "Wiring Bundle": 5,
        "Silver-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Gold Laser Head": 5,
        "Pressure Vessel": 5,
        "T2 Gold Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Gold and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Uranium Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Uranium Laser Head": 6,
        "Uranium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Uranium and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Uranium Laser Head": 6,
        "Pressure Vessel": 6,
        "T2 Uranium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Uranium and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Uranium Mining Laser",
      "base_seconds": 129600,
      "base_fee_c": 2160,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Uranium Laser Head": 6,
        "Pressure Vessel": 6,
        "T2 Uranium Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Uranium and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Tin Mining Laser",
      "base_seconds": 25200,
      "base_fee_c": 420,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Tin Laser Head": 4
      },
      "description": "T2 mining laser · Mines Tin and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Tin Mining Laser",
      "base_seconds": 50400,
      "base_fee_c": 840,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Tin Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Tin Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Tin and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Tin Mining Laser",
      "base_seconds": 75600,
      "base_fee_c": 1260,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Tin Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Tin Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Tin and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nickel Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Nickel Laser Head": 4
      },
      "description": "T2 mining laser · Mines Nickel and Ice at 0.15 m³/s. Requires a T2 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Liquid Hydrogen Nickel Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Nickel Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Nickel Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Nickel and Ice at 0.1725 m³/s. Requires a T2 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T2 Nuclear Nickel Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Steel Frame": 4,
        "Wiring Bundle": 4,
        "Silver-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Nickel Laser Head": 4,
        "Pressure Vessel": 4,
        "T2 Nickel Mining Laser": 1
      },
      "description": "T2 mining laser · Mines Nickel and Ice at 0.195 m³/s. Requires a T2 or higher ship. Requires Nuclear Fuel Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 10
    },
    {
      "name": "T3 Iron Mining Laser",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "T2 Iron Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Iron and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Pressure Vessel": 3,
        "T3 Iron Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Iron and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Iron Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Pressure Vessel": 3,
        "T3 Iron Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Iron and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Copper Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "T2 Copper Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Copper and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Pressure Vessel": 4,
        "T3 Copper Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Copper and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Copper Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Pressure Vessel": 4,
        "T3 Copper Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Copper and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Silicon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "T2 Silicon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silicon and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silicon and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Silicon Mining Laser",
      "base_seconds": 129600,
      "base_fee_c": 2160,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silicon and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Carbon Mining Laser",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "T2 Carbon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Carbon and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Carbon and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Carbon Mining Laser",
      "base_seconds": 129600,
      "base_fee_c": 2160,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Pressure Vessel": 5,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Carbon and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Titanium Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "T2 Titanium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Titanium and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Titanium and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Titanium Mining Laser",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Titanium and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Silver Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "T2 Silver Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silver and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Silver Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silver and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Silver Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Silver Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Silver and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Gold Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "T2 Gold Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Gold and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Gold Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Gold and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Gold Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Pressure Vessel": 8,
        "T3 Gold Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Gold and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Uranium Mining Laser",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "T2 Uranium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Uranium and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Pressure Vessel": 9,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Uranium and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Uranium Mining Laser",
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Pressure Vessel": 9,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Uranium and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Tin Mining Laser",
      "base_seconds": 50400,
      "base_fee_c": 840,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "T2 Tin Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Tin and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Tin Mining Laser",
      "base_seconds": 100800,
      "base_fee_c": 1680,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Tin Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Tin and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Tin Mining Laser",
      "base_seconds": 151200,
      "base_fee_c": 2520,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Tin Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Tin and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nickel Mining Laser",
      "base_seconds": 57600,
      "base_fee_c": 960,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "T2 Nickel Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Nickel and Ice at 0.2 m³/s. Requires a T3 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Liquid Hydrogen Nickel Mining Laser",
      "base_seconds": 115200,
      "base_fee_c": 1920,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Nickel Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Nickel and Ice at 0.23 m³/s. Requires a T3 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 7.5% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T3 Nuclear Nickel Mining Laser",
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Pressure Vessel": 6,
        "T3 Nickel Mining Laser": 1
      },
      "description": "T3 mining laser · Mines Nickel and Ice at 0.26 m³/s. Requires a T3 or higher ship. Requires Nuclear Fuel Cartridge. Drains 15% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 20
    },
    {
      "name": "T1 Cargo Expansion",
      "requiredSkill": "fabricator",
      "requiredLevel": 1,
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Hull Panel": 10,
        "Structural Frame": 10,
        "Titanium Brace": 10,
        "Composite Panel": 5,
        "Actuator": 5
      },
      "description": "T1 Cargo Expansion · Fits one Utility Slot on a matching-tier ship. Each fitted expansion adds 100% of base cargo slot depth and 50% of base travel time.",
      "category": "Utility Modules"
    },
    {
      "name": "T2 Cargo Expansion",
      "requiredSkill": "fabricator",
      "requiredLevel": 10,
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Hull Panel": 20,
        "Steel Frame": 20,
        "Titanium Brace": 20,
        "Composite Panel": 10,
        "Actuator": 10
      },
      "description": "T2 Cargo Expansion · Fits one Utility Slot on a matching-tier ship. Each fitted expansion adds 100% of base cargo slot depth and 50% of base travel time.",
      "category": "Utility Modules"
    },
    {
      "name": "T3 Cargo Expansion",
      "requiredSkill": "fabricator",
      "requiredLevel": 20,
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Hull Panel": 30,
        "Titanium Steel Frame": 30,
        "Titanium Brace": 30,
        "Composite Panel": 15,
        "Actuator": 15
      },
      "description": "T3 Cargo Expansion · Fits one Utility Slot on a matching-tier ship. Each fitted expansion adds 100% of base cargo slot depth and 50% of base travel time.",
      "category": "Utility Modules"
    },
    {
      "name": "T4 Cargo Expansion",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 345600,
      "base_fee_c": 5760,
      "inputs_items": {
        "Silicarb Casing": 50,
        "Titanium Steel Frame": 50,
        "Precision Servo": 40,
        "Wiring Bundle": 20
      },
      "description": "T4 Cargo Expansion · Fits one Utility Slot on a matching-tier ship. Each fitted expansion adds 100% of base cargo slot depth and 50% of base travel time.",
      "category": "Utility Modules"
    },
    {
      "name": "T1 Auxiliary Fuel Tank",
      "requiredSkill": "fabricator",
      "requiredLevel": 1,
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Hull Panel": 10,
        "Structural Frame": 10,
        "Titanium Brace": 10,
        "Composite Panel": 5,
        "Actuator": 5
      },
      "description": "Adds 100% extra fuel cartridge capacity (all types) and adds 10% travel time per tank. Heavy Hauler does not reduce this penalty. Requires a matching T1 ship with Fuel and Utility Slots. Designed by Droppy",
      "category": "Utility Modules"
    },
    {
      "name": "T2 Auxiliary Fuel Tank",
      "requiredSkill": "fabricator",
      "requiredLevel": 10,
      "base_seconds": 172800,
      "base_fee_c": 2880,
      "inputs_items": {
        "Hull Panel": 20,
        "Steel Frame": 20,
        "Titanium Brace": 20,
        "Composite Panel": 10,
        "Actuator": 10
      },
      "description": "Adds 100% extra fuel cartridge capacity (all types) and adds 10% travel time per tank. Heavy Hauler does not reduce this penalty. Requires a matching T2 ship with Fuel and Utility Slots. Designed by Droppy",
      "category": "Utility Modules"
    },
    {
      "name": "T3 Auxiliary Fuel Tank",
      "requiredSkill": "fabricator",
      "requiredLevel": 20,
      "base_seconds": 259200,
      "base_fee_c": 4320,
      "inputs_items": {
        "Hull Panel": 30,
        "Titanium Steel Frame": 30,
        "Titanium Brace": 30,
        "Composite Panel": 15,
        "Actuator": 15
      },
      "description": "Adds 100% extra fuel cartridge capacity (all types) and adds 10% travel time per tank. Heavy Hauler does not reduce this penalty. Requires a matching T3 ship with Fuel and Utility Slots. Designed by Droppy",
      "category": "Utility Modules"
    },
    {
      "name": "T4 Auxiliary Fuel Tank",
      "requiredSkill": "fabricator",
      "requiredLevel": 30,
      "base_seconds": 345600,
      "base_fee_c": 5760,
      "inputs_items": {
        "Silicarb Casing": 40,
        "Titanium Steel Frame": 40,
        "Pressure Vessel": 40,
        "Ceramic Liner": 20,
        "Heat Sink": 10,
        "Wiring Bundle": 20
      },
      "description": "Adds 100% extra fuel cartridge capacity (all types) and adds 10% travel time per tank. Heavy Hauler does not reduce this penalty. Requires a matching T4 ship with Fuel and Utility Slots. Designed by Droppy",
      "category": "Utility Modules"
    },
    {
      "name": "T1 Engine 1",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Pressure Vessel": 1,
        "Heat Sink": 1
      },
      "description": "T1 engine · Moves your ship at 30 seconds per distance. Requires a T1 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T1 Engine 2",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "T1 Engine 1": 1
      },
      "description": "T1 engine · Moves your ship at 27.5 seconds per distance. Requires a T1 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T2 Engine 1",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Pressure Vessel": 2,
        "Heat Sink": 2,
        "Titanium Brace": 2,
        "Sensor Array": 2,
        "T1 Engine 2": 1
      },
      "description": "T2 engine · Moves your ship at 25 seconds per distance. Requires a T2 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T2 Engine 2",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Pressure Vessel": 6,
        "Heat Sink": 6,
        "Titanium Brace": 6,
        "Sensor Array": 6,
        "T2 Engine 1": 1
      },
      "description": "T2 engine · Moves your ship at 22.5 seconds per distance. Requires a T2 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T3 Engine 1",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "T2 Engine 2": 1
      },
      "description": "T3 engine · Moves your ship at 20 seconds per distance. Requires a T3 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T3 Engine 2",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 9,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "T3 Engine 1": 1
      },
      "description": "T3 engine · Moves your ship at 17.5 seconds per distance. Requires a T3 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T1 Fuel Powered Engine",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "Ceramic Liner": 2,
        "Sensor Array": 1,
        "T1 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 25 s/distance fueled, 30 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines"
    },
    {
      "name": "T2 Fuel Powered Engine",
      "base_seconds": 43200,
      "base_fee_c": 720,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Pressure Vessel": 6,
        "Heat Sink": 6,
        "Titanium Brace": 6,
        "Sensor Array": 8,
        "Ceramic Liner": 4,
        "T2 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 20 s/distance fueled, 25 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines"
    },
    {
      "name": "T3 Fuel Powered Engine",
      "base_seconds": 86400,
      "base_fee_c": 1440,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 12,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Ceramic Liner": 6,
        "T3 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 15 s/distance fueled, 20 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines"
    },
    {
      "name": "T1 Drone Bay 1",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Actuator": 1
      },
      "description": "T1 drone bay · Holds 1 hauling drone. Requires a T1 or higher ship and accepts drones up to the bay’s tier.",
      "category": "Drone Bays"
    },
    {
      "name": "T1 Drone Bay 2",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Structural Frame": 3,
        "Wiring Bundle": 3,
        "Circuit Board": 3,
        "Actuator": 3,
        "T1 Drone Bay 1": 1
      },
      "description": "T1 drone bay · Holds 2 hauling drones. Requires a T1 or higher ship and accepts drones up to the bay’s tier.",
      "category": "Drone Bays"
    },
    {
      "name": "T2 Drone Bay 1",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Actuator": 2,
        "Titanium Brace": 2,
        "Sensor Array": 2,
        "T1 Drone Bay 2": 1
      },
      "description": "T2 drone bay · Holds 3 hauling drones. Requires a T2 or higher ship and accepts drones up to the bay’s tier.",
      "category": "Drone Bays"
    },
    {
      "name": "T2 Drone Bay 2",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Steel Frame": 6,
        "Wiring Bundle": 6,
        "Silver-plated Circuit Board": 6,
        "Actuator": 6,
        "Titanium Brace": 6,
        "Sensor Array": 6,
        "T2 Drone Bay 1": 1
      },
      "description": "T2 drone bay · Holds 4 hauling drones. Requires a T2 or higher ship and accepts drones up to the bay’s tier.",
      "category": "Drone Bays"
    },
    {
      "name": "T3 Drone Bay 1",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Actuator": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "T2 Drone Bay 2": 1
      },
      "description": "T3 drone bay · Holds 5 hauling drones. Requires a T3 or higher ship and accepts drones up to the bay’s tier.",
      "category": "Drone Bays"
    },
    {
      "name": "T3 Drone Bay 2",
      "base_seconds": 21600,
      "base_fee_c": 360,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Actuator": 9,
        "Titanium Brace": 9,
        "Sensor Array": 9,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "T3 Drone Bay 1": 1
      },
      "description": "T3 drone bay · Holds 6 hauling drones. Requires a T3 or higher ship and accepts drones up to the bay’s tier.",
      "category": "Drone Bays"
    },
    {
      "name": "T1 Capacity Drone",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Actuator": 1
      },
      "description": "T1 hauling drone · Automatically delivers full loads of raw ore or Ice from your ship to a station and returns. Cargo 35 m³ · 120 seconds per distance · Fuel tank 2 m³ · Uses 0.1 m³ Fuel per distance. Requires a T1 or higher drone bay and ship.",
      "category": "Drones"
    },
    {
      "name": "T1 Speed Drone",
      "base_seconds": 7200,
      "base_fee_c": 120,
      "inputs_items": {
        "Structural Frame": 1,
        "Wiring Bundle": 1,
        "Circuit Board": 1,
        "Actuator": 1
      },
      "description": "T1 hauling drone · Automatically delivers full loads of raw ore or Ice from your ship to a station and returns. Cargo 20 m³ · 90 seconds per distance · Fuel tank 2 m³ · Uses 0.05 m³ Fuel per distance. Requires a T1 or higher drone bay and ship.",
      "category": "Drones"
    },
    {
      "name": "T2 Capacity Drone",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Actuator": 2,
        "Titanium Brace": 2,
        "Sensor Array": 2,
        "T1 Capacity Drone": 1
      },
      "description": "T2 hauling drone · Automatically delivers full loads of raw ore or Ice from your ship to a station and returns. Cargo 45 m³ · 100 seconds per distance · Fuel tank 4 m³ · Uses 0.2 m³ Fuel per distance. Requires a T2 or higher drone bay and ship.",
      "category": "Drones"
    },
    {
      "name": "T2 Speed Drone",
      "base_seconds": 14400,
      "base_fee_c": 240,
      "inputs_items": {
        "Steel Frame": 2,
        "Wiring Bundle": 2,
        "Silver-plated Circuit Board": 2,
        "Actuator": 2,
        "Titanium Brace": 2,
        "Sensor Array": 2,
        "T1 Speed Drone": 1
      },
      "description": "T2 hauling drone · Automatically delivers full loads of raw ore or Ice from your ship to a station and returns. Cargo 25 m³ · 75 seconds per distance · Fuel tank 4 m³ · Uses 0.1 m³ Fuel per distance. Requires a T2 or higher drone bay and ship.",
      "category": "Drones"
    },
    {
      "name": "T3 Capacity Drone",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Actuator": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "T2 Capacity Drone": 1
      },
      "description": "T3 hauling drone · Automatically delivers full loads of raw ore or Ice from your ship to a station and returns. Cargo 55 m³ · 86 seconds per distance · Fuel tank 6 m³ · Uses 0.3 m³ Fuel per distance. Requires a T3 or higher drone bay and ship.",
      "category": "Drones"
    },
    {
      "name": "T3 Speed Drone",
      "base_seconds": 28800,
      "base_fee_c": 480,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Actuator": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "T2 Speed Drone": 1
      },
      "description": "T3 hauling drone · Automatically delivers full loads of raw ore or Ice from your ship to a station and returns. Cargo 30 m³ · 50 seconds per distance · Fuel tank 6 m³ · Uses 0.15 m³ Fuel per distance. Requires a T3 or higher drone bay and ship.",
      "category": "Drones"
    },
    {
      "name": "Habitat Module",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Hull Panel": 3,
        "Steel Frame": 2,
        "Composite Panel": 2,
        "Pressure Vessel": 2,
        "Wiring Bundle": 1,
        "Silver-plated Circuit Board": 1
      },
      "description": "Station equipment delivered to local maintenance projects. Packed volume: 100 m³.",
      "category": "Station equipment"
    },
    {
      "name": "Airlock",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Hull Panel": 2,
        "Pressure Vessel": 2,
        "Actuator": 2,
        "Circuit Board": 1,
        "Wiring Bundle": 1
      },
      "description": "Station equipment delivered to local maintenance projects. Packed volume: 100 m³.",
      "category": "Station equipment"
    },
    {
      "name": "Storage Container",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Hull Panel": 4,
        "Structural Frame": 3,
        "Composite Panel": 2,
        "Actuator": 1
      },
      "description": "Station equipment delivered to local maintenance projects. Packed volume: 100 m³.",
      "category": "Station equipment"
    },
    {
      "name": "Printing Assembly",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Structural Frame": 2,
        "Actuator": 3,
        "Circuit Board": 2,
        "Wiring Bundle": 2,
        "Heat Sink": 1,
        "Gold-plated Circuit Board": 1
      },
      "description": "Station equipment delivered to local maintenance projects. Packed volume: 100 m³.",
      "category": "Station equipment"
    },
    {
      "name": "Fabrication Arm",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Structural Frame": 2,
        "Actuator": 4,
        "Circuit Board": 2,
        "Wiring Bundle": 1,
        "Titanium Brace": 1,
        "Gold-plated Circuit Board": 1
      },
      "description": "Station equipment delivered to local maintenance projects. Packed volume: 100 m³.",
      "category": "Station equipment"
    },
    {
      "name": "Refinery Core",
      "base_seconds": 1800,
      "base_fee_c": 30,
      "inputs_items": {
        "Pressure Vessel": 3,
        "Ceramic Liner": 3,
        "Heat Sink": 2,
        "Structural Frame": 1,
        "Circuit Board": 1,
        "Gold-plated Circuit Board": 1
      },
      "description": "Station equipment delivered to local maintenance projects. Packed volume: 100 m³.",
      "category": "Station equipment"
    },
    {
      "name": "T4 Engine 1",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Pressure Vessel": 3,
        "Heat Sink": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Engine 2": 1
      },
      "description": "T4 engine · Moves your ship at 20 seconds per distance. Requires a T4 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T4 Engine 2",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 9,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Engine 1": 1
      },
      "description": "T4 engine · Moves your ship at 17.5 seconds per distance. Requires a T4 or higher ship.",
      "category": "Engines"
    },
    {
      "name": "T4 Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Steel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Steel at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Steel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Steel at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Steel Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Iron Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Steel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Steel at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 1. Primary material: Iron (83.33%). Secondary material: Carbon (16.67%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Titanium Steel Laser",
      "faction": "Veyra",
      "base_seconds": 324000,
      "base_fee_c": 5400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Titanium Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Titanium Steel Laser": 1
      },
      "description": "Veyran Titanium Steel laser. Ratio changed in 0.8.9; exact two-deposit ratio needs verification.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Bronze Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Bronze at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Bronze Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Bronze at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Bronze Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Tin Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Bronze Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Bronze at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (88%). Secondary material: Tin (12%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Cupronickel at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Cupronickel at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Cupronickel Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Copper Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Cupronickel Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Cupronickel at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Copper (75%). Secondary material: Nickel (25%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Invar Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Invar at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Invar Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Invar at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Invar Laser",
      "faction": "Veyra",
      "base_seconds": 324000,
      "base_fee_c": 5400,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Iron Laser Head": 3,
        "Nickel Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Veyran Invar Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Invar at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Iron (64%). Secondary material: Nickel (36%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Veyran Silicarb Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Silicarb at 0.225 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Silicarb Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Silicarb at 0.2588 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Veyran Silicarb Laser",
      "faction": "Veyra",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Silicon Laser Head": 3,
        "Carbon Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Veyran Silicarb Laser": 1
      },
      "description": "T4 mining laser. Mines Unrefined Silicarb at 0.2925 m³/s using two deposits on the same asteroid. Requires Mining level 20. Primary material: Silicon (70%). Secondary material: Carbon (30%). Alloy quality is lower when either deposit’s yield differs from its expected percentage. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Iron Mining Laser",
      "base_seconds": 36000,
      "base_fee_c": 600,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Iron Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Iron and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Iron Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 3,
        "T4 Iron Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Iron and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Iron Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Heat Sink": 3,
        "Iron Laser Head": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 3,
        "T4 Iron Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Iron and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Copper Mining Laser",
      "base_seconds": 45000,
      "base_fee_c": 750,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Copper Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Copper and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Copper Mining Laser",
      "base_seconds": 90000,
      "base_fee_c": 1500,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 4,
        "T4 Copper Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Copper and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Copper Mining Laser",
      "base_seconds": 135000,
      "base_fee_c": 2250,
      "inputs_items": {
        "Titanium Steel Frame": 4,
        "Wiring Bundle": 4,
        "Gold-plated Circuit Board": 4,
        "Heat Sink": 4,
        "Copper Laser Head": 4,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 4,
        "T4 Copper Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Copper and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Silicon Mining Laser",
      "base_seconds": 54000,
      "base_fee_c": 900,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Silicon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silicon and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Silicon Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Silicon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silicon and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Silicon Mining Laser",
      "base_seconds": 162000,
      "base_fee_c": 2700,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Silicon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Silicon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silicon and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Carbon Mining Laser",
      "base_seconds": 54000,
      "base_fee_c": 900,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Carbon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Carbon and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Carbon Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Carbon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Carbon and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Carbon Mining Laser",
      "base_seconds": 162000,
      "base_fee_c": 2700,
      "inputs_items": {
        "Titanium Steel Frame": 5,
        "Wiring Bundle": 5,
        "Gold-plated Circuit Board": 5,
        "Heat Sink": 5,
        "Carbon Laser Head": 5,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 5,
        "T4 Carbon Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Carbon and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Titanium Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Titanium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Titanium and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Titanium Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Titanium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Titanium and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Titanium Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Titanium Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Titanium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Titanium and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Silver Mining Laser",
      "base_seconds": 90000,
      "base_fee_c": 1500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Silver Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silver and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Silver Mining Laser",
      "base_seconds": 180000,
      "base_fee_c": 3000,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Silver Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silver and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Silver Mining Laser",
      "base_seconds": 270000,
      "base_fee_c": 4500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Silver Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Silver Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Silver and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Gold Mining Laser",
      "base_seconds": 90000,
      "base_fee_c": 1500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Gold Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Gold and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Gold Mining Laser",
      "base_seconds": 180000,
      "base_fee_c": 3000,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Gold Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Gold and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Gold Mining Laser",
      "base_seconds": 270000,
      "base_fee_c": 4500,
      "inputs_items": {
        "Titanium Steel Frame": 8,
        "Wiring Bundle": 8,
        "Gold-plated Circuit Board": 8,
        "Heat Sink": 8,
        "Gold Laser Head": 8,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 8,
        "T4 Gold Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Gold and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Uranium Mining Laser",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Uranium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Uranium and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Uranium Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 9,
        "T4 Uranium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Uranium and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Uranium Mining Laser",
      "base_seconds": 324000,
      "base_fee_c": 5400,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Heat Sink": 9,
        "Uranium Laser Head": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 9,
        "T4 Uranium Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Uranium and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Tin Mining Laser",
      "base_seconds": 63000,
      "base_fee_c": 1050,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Tin Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Tin and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Tin Mining Laser",
      "base_seconds": 126000,
      "base_fee_c": 2100,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Tin Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Tin and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Tin Mining Laser",
      "base_seconds": 189000,
      "base_fee_c": 3150,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Tin Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Tin Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Tin and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nickel Mining Laser",
      "base_seconds": 72000,
      "base_fee_c": 1200,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Nickel Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Nickel and Ice at 0.225 m³/s. Requires a T4 or higher ship.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Liquid Hydrogen Nickel Mining Laser",
      "base_seconds": 144000,
      "base_fee_c": 2400,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Nickel Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Nickel and Ice at 0.2588 m³/s. Requires a T4 or higher ship. Requires Liquid Hydrogen Cartridge. Drains 10% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Nuclear Nickel Mining Laser",
      "base_seconds": 216000,
      "base_fee_c": 3600,
      "inputs_items": {
        "Titanium Steel Frame": 6,
        "Wiring Bundle": 6,
        "Gold-plated Circuit Board": 6,
        "Heat Sink": 6,
        "Nickel Laser Head": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "Pressure Vessel": 6,
        "T4 Nickel Mining Laser": 1
      },
      "description": "T4 mining laser · Mines Nickel and Ice at 0.2925 m³/s. Requires a T4 or higher ship. Requires Nuclear Fuel Cartridge. Drains 20% of one cartridge per minute while mining; stops when fuel runs out.",
      "category": "Mining lasers",
      "mining_level_required": 30
    },
    {
      "name": "T4 Drone Bay 1",
      "base_seconds": 27000,
      "base_fee_c": 450,
      "inputs_items": {
        "Titanium Steel Frame": 3,
        "Wiring Bundle": 3,
        "Gold-plated Circuit Board": 3,
        "Actuator": 3,
        "Titanium Brace": 3,
        "Sensor Array": 3,
        "Radiation Shield": 3,
        "Composite Panel": 3,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T3 Drone Bay 2": 1
      },
      "description": "T4 drone bay · Holds 6 hauling drones. Requires a T4 or higher ship and accepts drones up to the bay’s tier. Supports Auto Launch when mining starts and manual dispatch of partial loads.",
      "category": "Drone Bays"
    },
    {
      "name": "T4 Drone Bay 2",
      "base_seconds": 27000,
      "base_fee_c": 450,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Actuator": 9,
        "Titanium Brace": 9,
        "Sensor Array": 9,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Drone Bay 1": 1
      },
      "description": "T4 drone bay · Holds 8 hauling drones. Requires a T4 or higher ship and accepts drones up to the bay’s tier. Supports Auto Launch when mining starts and manual dispatch of partial loads.",
      "category": "Drone Bays"
    },
    {
      "name": "T4 Fuel Powered Engine",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 12,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Ceramic Liner": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Engine 1": 1
      },
      "description": "Consumes 1% of a Liquid Hydrogen Cartridge per distance: 15 s/distance fueled, 20 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines"
    },
    {
      "name": "T4 Nuclear Powered Engine",
      "base_seconds": 108000,
      "base_fee_c": 1800,
      "inputs_items": {
        "Titanium Steel Frame": 9,
        "Wiring Bundle": 9,
        "Gold-plated Circuit Board": 9,
        "Pressure Vessel": 9,
        "Heat Sink": 9,
        "Titanium Brace": 9,
        "Sensor Array": 12,
        "Radiation Shield": 9,
        "Composite Panel": 9,
        "Ceramic Liner": 6,
        "Silicarb Casing": 1,
        "Precision Servo": 1,
        "T4 Engine 1": 1
      },
      "description": "Consumes 1% of a Nuclear Fuel Cartridge per distance: 15 s/distance fueled, 20 s/distance without fuel. Slows down when fuel runs out.",
      "category": "Engines"
    }
  ],
  "drone_specs": [
    {
      "name": "T1 Capacity Drone",
      "tier": 1,
      "cargo_m3": 35,
      "seconds_per_distance": 120,
      "fuel_m3_per_distance": 0.1,
      "tank_m3": 2
    },
    {
      "name": "T1 Speed Drone",
      "tier": 1,
      "cargo_m3": 20,
      "seconds_per_distance": 90,
      "fuel_m3_per_distance": 0.05,
      "tank_m3": 2
    },
    {
      "name": "T2 Capacity Drone",
      "tier": 2,
      "cargo_m3": 45,
      "seconds_per_distance": 100,
      "fuel_m3_per_distance": 0.2,
      "tank_m3": 4
    },
    {
      "name": "T2 Speed Drone",
      "tier": 2,
      "cargo_m3": 25,
      "seconds_per_distance": 75,
      "fuel_m3_per_distance": 0.1,
      "tank_m3": 4
    },
    {
      "name": "T3 Capacity Drone",
      "tier": 3,
      "cargo_m3": 55,
      "seconds_per_distance": 86,
      "fuel_m3_per_distance": 0.3,
      "tank_m3": 6
    },
    {
      "name": "T3 Speed Drone",
      "tier": 3,
      "cargo_m3": 30,
      "seconds_per_distance": 50,
      "fuel_m3_per_distance": 0.15,
      "tank_m3": 6
    }
  ],
  "reference_items": [
    {
      "name": "Data Capsule",
      "description": "During the Veyra observation stage, pilots collected these capsules at observation posts and delivered them by ship to Directorate HQ. Each capsule occupied 1 m³."
    }
  ],
  "alloys": [
    {
      "name": "Steel",
      "primary": "Iron",
      "secondary": "Carbon",
      "share": 0.8333333333333334,
      "level": 1
    },
    {
      "name": "Titanium Steel",
      "primary": "Iron",
      "secondary": "Titanium",
      "share": 0.95,
      "level": 1
    },
    {
      "name": "Bronze",
      "primary": "Copper",
      "secondary": "Tin",
      "share": 0.88,
      "level": 20
    },
    {
      "name": "Cupronickel",
      "primary": "Copper",
      "secondary": "Nickel",
      "share": 0.75,
      "level": 20
    },
    {
      "name": "Invar",
      "primary": "Iron",
      "secondary": "Nickel",
      "share": 0.64,
      "level": 20
    },
    {
      "name": "Silicarb",
      "primary": "Silicon",
      "secondary": "Carbon",
      "share": 0.7,
      "level": 20
    }
  ],
  "blueprints": [
    {
      "name": "Delver I Blueprint",
      "model": "Delver I",
      "craft": "Delver I",
      "specialization": null,
      "npcPrice": 75000,
      "method": "Copy",
      "fee": 15000,
      "seconds": 21600,
      "requirements": {
        "T1 Ship Design Package": 5
      },
      "depth": 20
    },
    {
      "name": "Iron Delver I Blueprint",
      "model": "Delver I",
      "craft": "Iron Delver I",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Iron Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Iron Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Copper Delver I Blueprint",
      "model": "Delver I",
      "craft": "Copper Delver I",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Copper Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Copper Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Silicon Delver I Blueprint",
      "model": "Delver I",
      "craft": "Silicon Delver I",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Silicon Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Silicon Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Carbon Delver I Blueprint",
      "model": "Delver I",
      "craft": "Carbon Delver I",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Carbon Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Carbon Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Titanium Delver I Blueprint",
      "model": "Delver I",
      "craft": "Titanium Delver I",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Titanium Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Titanium Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Silver Delver I Blueprint",
      "model": "Delver I",
      "craft": "Silver Delver I",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Silver Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Silver Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Gold Delver I Blueprint",
      "model": "Delver I",
      "craft": "Gold Delver I",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Gold Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Gold Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Uranium Delver I Blueprint",
      "model": "Delver I",
      "craft": "Uranium Delver I",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Delver I Blueprint": 1,
        "Uranium Laser Head": 50
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Uranium Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Delver II Blueprint",
      "model": "Delver II",
      "craft": "Delver II",
      "specialization": null,
      "npcPrice": 225000,
      "method": "Copy",
      "fee": 50000,
      "seconds": 43200,
      "requirements": {
        "T2 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Delver I",
        "fee": 12500,
        "item": "T2 Ship Design Package",
        "count": 25
      },
      "depth": 20
    },
    {
      "name": "Iron Delver II Blueprint",
      "model": "Delver II",
      "craft": "Iron Delver II",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Iron Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Iron Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Copper Delver II Blueprint",
      "model": "Delver II",
      "craft": "Copper Delver II",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Copper Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Copper Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Silicon Delver II Blueprint",
      "model": "Delver II",
      "craft": "Silicon Delver II",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Silicon Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Silicon Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Carbon Delver II Blueprint",
      "model": "Delver II",
      "craft": "Carbon Delver II",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Carbon Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Carbon Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Titanium Delver II Blueprint",
      "model": "Delver II",
      "craft": "Titanium Delver II",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Titanium Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Titanium Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Silver Delver II Blueprint",
      "model": "Delver II",
      "craft": "Silver Delver II",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Silver Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Silver Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Gold Delver II Blueprint",
      "model": "Delver II",
      "craft": "Gold Delver II",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Gold Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Gold Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Uranium Delver II Blueprint",
      "model": "Delver II",
      "craft": "Uranium Delver II",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Uranium Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Uranium Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Tin Delver II Blueprint",
      "model": "Delver II",
      "craft": "Tin Delver II",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Tin Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Tin Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Nickel Delver II Blueprint",
      "model": "Delver II",
      "craft": "Nickel Delver II",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Delver II Blueprint": 1,
        "Nickel Laser Head": 100
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T2 Nickel Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Delver III Blueprint",
      "model": "Delver III",
      "craft": "Delver III",
      "specialization": null,
      "method": "Copy",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "T3 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Delver II",
        "fee": 18750,
        "item": "T3 Ship Design Package",
        "count": 25
      },
      "depth": 20
    },
    {
      "name": "Iron Delver III Blueprint",
      "model": "Delver III",
      "craft": "Iron Delver III",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Iron Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Iron Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Copper Delver III Blueprint",
      "model": "Delver III",
      "craft": "Copper Delver III",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Copper Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Copper Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silicon Delver III Blueprint",
      "model": "Delver III",
      "craft": "Silicon Delver III",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Silicon Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Silicon Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Carbon Delver III Blueprint",
      "model": "Delver III",
      "craft": "Carbon Delver III",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Carbon Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Carbon Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Titanium Delver III Blueprint",
      "model": "Delver III",
      "craft": "Titanium Delver III",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Titanium Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Titanium Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silver Delver III Blueprint",
      "model": "Delver III",
      "craft": "Silver Delver III",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Silver Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Silver Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Gold Delver III Blueprint",
      "model": "Delver III",
      "craft": "Gold Delver III",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Gold Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Gold Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Uranium Delver III Blueprint",
      "model": "Delver III",
      "craft": "Uranium Delver III",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Uranium Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Uranium Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Tin Delver III Blueprint",
      "model": "Delver III",
      "craft": "Tin Delver III",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Tin Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Tin Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Nickel Delver III Blueprint",
      "model": "Delver III",
      "craft": "Nickel Delver III",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Nickel Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T3 Nickel Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Steel Delver III Blueprint",
      "model": "Delver III",
      "craft": "Steel Delver III",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Iron Laser Head": 150,
        "Carbon Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Veyran Steel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Titanium Steel Delver III Blueprint",
      "model": "Delver III",
      "craft": "Titanium Steel Delver III",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Iron Laser Head": 150,
        "Titanium Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Veyran Titanium Steel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Bronze Delver III Blueprint",
      "model": "Delver III",
      "craft": "Bronze Delver III",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Copper Laser Head": 150,
        "Tin Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Veyran Bronze Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Cupronickel Delver III Blueprint",
      "model": "Delver III",
      "craft": "Cupronickel Delver III",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Copper Laser Head": 150,
        "Nickel Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Veyran Cupronickel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Invar Delver III Blueprint",
      "model": "Delver III",
      "craft": "Invar Delver III",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Iron Laser Head": 150,
        "Nickel Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Veyran Invar Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silicarb Delver III Blueprint",
      "model": "Delver III",
      "craft": "Silicarb Delver III",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Delver III Blueprint": 1,
        "Silicon Laser Head": 150,
        "Carbon Laser Head": 150
      },
      "depth": 20,
      "fixedLaser": {
        "name": "Veyran Silicarb Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Delver IV",
      "specialization": null,
      "method": "Copy",
      "fee": 200000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Delver III",
        "fee": 25000,
        "item": "T4 Ship Design Package",
        "count": 25
      },
      "depth": 20
    },
    {
      "name": "Iron Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Iron Delver IV",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Iron Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Iron Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Copper Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Copper Delver IV",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Copper Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Copper Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silicon Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Silicon Delver IV",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Silicon Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Silicon Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Carbon Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Carbon Delver IV",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Carbon Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Carbon Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Titanium Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Titanium Delver IV",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Titanium Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Titanium Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silver Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Silver Delver IV",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Silver Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Silver Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Gold Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Gold Delver IV",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Gold Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Gold Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Uranium Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Uranium Delver IV",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Uranium Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Uranium Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Tin Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Tin Delver IV",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Tin Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Tin Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Nickel Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Nickel Delver IV",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Nickel Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Nickel Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Steel Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Steel Delver IV",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Carbon Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Veyran Steel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Titanium Steel Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Titanium Steel Delver IV",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Titanium Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Veyran Titanium Steel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Bronze Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Bronze Delver IV",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Copper Laser Head": 200,
        "Tin Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Veyran Bronze Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Cupronickel Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Cupronickel Delver IV",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Copper Laser Head": 200,
        "Nickel Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Veyran Cupronickel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Invar Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Invar Delver IV",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Nickel Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Veyran Invar Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silicarb Delver IV Blueprint",
      "model": "Delver IV",
      "craft": "Silicarb Delver IV",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Delver IV Blueprint": 1,
        "Silicon Laser Head": 200,
        "Carbon Laser Head": 200
      },
      "depth": 20,
      "fixedLaser": {
        "name": "T4 Veyran Silicarb Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Atlas I",
      "specialization": null,
      "npcPrice": 75000,
      "method": "Copy",
      "fee": 15000,
      "seconds": 21600,
      "requirements": {
        "T1 Ship Design Package": 5
      },
      "depth": 100
    },
    {
      "name": "Ice Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Ice Atlas I",
      "specialization": "water",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Water": 1000
      },
      "depth": 200
    },
    {
      "name": "Iron Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Iron Atlas I",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Iron": 1000
      },
      "depth": 200
    },
    {
      "name": "Copper Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Copper Atlas I",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Copper": 1000
      },
      "depth": 200
    },
    {
      "name": "Silicon Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Silicon Atlas I",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Silicon": 1000
      },
      "depth": 200
    },
    {
      "name": "Carbon Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Carbon Atlas I",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Carbon": 1000
      },
      "depth": 200
    },
    {
      "name": "Titanium Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Titanium Atlas I",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Titanium": 1000
      },
      "depth": 200
    },
    {
      "name": "Silver Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Silver Atlas I",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Silver": 1000
      },
      "depth": 200
    },
    {
      "name": "Gold Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Gold Atlas I",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Gold": 1000
      },
      "depth": 200
    },
    {
      "name": "Uranium Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Uranium Atlas I",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Uranium": 1000
      },
      "depth": 200
    },
    {
      "name": "Tin Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Tin Atlas I",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Tin": 1000
      },
      "depth": 200
    },
    {
      "name": "Nickel Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Nickel Atlas I",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Nickel": 1000
      },
      "depth": 200
    },
    {
      "name": "Steel Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Steel Atlas I",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Steel": 1000
      },
      "depth": 200
    },
    {
      "name": "Titanium Steel Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Titanium Steel Atlas I",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Titanium Steel": 1000
      },
      "depth": 200
    },
    {
      "name": "Bronze Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Bronze Atlas I",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Bronze": 1000
      },
      "depth": 200
    },
    {
      "name": "Cupronickel Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Cupronickel Atlas I",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Cupronickel": 1000
      },
      "depth": 200
    },
    {
      "name": "Invar Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Invar Atlas I",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Invar": 1000
      },
      "depth": 200
    },
    {
      "name": "Silicarb Atlas I Blueprint",
      "model": "Atlas I",
      "craft": "Silicarb Atlas I",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Atlas I Blueprint": 1,
        "Silicarb": 1000
      },
      "depth": 200
    },
    {
      "name": "Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Atlas II",
      "specialization": null,
      "npcPrice": 225000,
      "method": "Copy",
      "fee": 50000,
      "seconds": 43200,
      "requirements": {
        "T2 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Atlas I",
        "fee": 12500,
        "item": "T2 Ship Design Package",
        "count": 25
      },
      "depth": 100
    },
    {
      "name": "Ice Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Ice Atlas II",
      "specialization": "water",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Water": 2000
      },
      "depth": 200
    },
    {
      "name": "Iron Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Iron Atlas II",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Iron": 2000
      },
      "depth": 200
    },
    {
      "name": "Copper Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Copper Atlas II",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Copper": 2000
      },
      "depth": 200
    },
    {
      "name": "Silicon Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Silicon Atlas II",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Silicon": 2000
      },
      "depth": 200
    },
    {
      "name": "Carbon Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Carbon Atlas II",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Carbon": 2000
      },
      "depth": 200
    },
    {
      "name": "Titanium Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Titanium Atlas II",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Titanium": 2000
      },
      "depth": 200
    },
    {
      "name": "Silver Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Silver Atlas II",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Silver": 2000
      },
      "depth": 200
    },
    {
      "name": "Gold Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Gold Atlas II",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Gold": 2000
      },
      "depth": 200
    },
    {
      "name": "Uranium Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Uranium Atlas II",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Uranium": 2000
      },
      "depth": 200
    },
    {
      "name": "Tin Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Tin Atlas II",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Tin": 2000
      },
      "depth": 200
    },
    {
      "name": "Nickel Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Nickel Atlas II",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Nickel": 2000
      },
      "depth": 200
    },
    {
      "name": "Steel Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Steel Atlas II",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Steel": 2000
      },
      "depth": 200
    },
    {
      "name": "Titanium Steel Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Titanium Steel Atlas II",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Titanium Steel": 2000
      },
      "depth": 200
    },
    {
      "name": "Bronze Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Bronze Atlas II",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Bronze": 2000
      },
      "depth": 200
    },
    {
      "name": "Cupronickel Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Cupronickel Atlas II",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Cupronickel": 2000
      },
      "depth": 200
    },
    {
      "name": "Invar Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Invar Atlas II",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Invar": 2000
      },
      "depth": 200
    },
    {
      "name": "Silicarb Atlas II Blueprint",
      "model": "Atlas II",
      "craft": "Silicarb Atlas II",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Atlas II Blueprint": 1,
        "Silicarb": 2000
      },
      "depth": 200
    },
    {
      "name": "Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Atlas III",
      "specialization": null,
      "method": "Copy",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "T3 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Atlas II",
        "fee": 18750,
        "item": "T3 Ship Design Package",
        "count": 25
      },
      "depth": 100
    },
    {
      "name": "Ice Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Ice Atlas III",
      "specialization": "water",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Water": 3000
      },
      "depth": 200
    },
    {
      "name": "Iron Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Iron Atlas III",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Iron": 3000
      },
      "depth": 200
    },
    {
      "name": "Copper Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Copper Atlas III",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Copper": 3000
      },
      "depth": 200
    },
    {
      "name": "Silicon Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Silicon Atlas III",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Silicon": 3000
      },
      "depth": 200
    },
    {
      "name": "Carbon Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Carbon Atlas III",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Carbon": 3000
      },
      "depth": 200
    },
    {
      "name": "Titanium Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Titanium Atlas III",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Titanium": 3000
      },
      "depth": 200
    },
    {
      "name": "Silver Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Silver Atlas III",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Silver": 3000
      },
      "depth": 200
    },
    {
      "name": "Gold Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Gold Atlas III",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Gold": 3000
      },
      "depth": 200
    },
    {
      "name": "Uranium Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Uranium Atlas III",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Uranium": 3000
      },
      "depth": 200
    },
    {
      "name": "Tin Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Tin Atlas III",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Tin": 3000
      },
      "depth": 200
    },
    {
      "name": "Nickel Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Nickel Atlas III",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Nickel": 3000
      },
      "depth": 200
    },
    {
      "name": "Steel Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Steel Atlas III",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Steel": 3000
      },
      "depth": 200
    },
    {
      "name": "Titanium Steel Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Titanium Steel Atlas III",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Titanium Steel": 3000
      },
      "depth": 200
    },
    {
      "name": "Bronze Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Bronze Atlas III",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Bronze": 3000
      },
      "depth": 200
    },
    {
      "name": "Cupronickel Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Cupronickel Atlas III",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Cupronickel": 3000
      },
      "depth": 200
    },
    {
      "name": "Invar Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Invar Atlas III",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Invar": 3000
      },
      "depth": 200
    },
    {
      "name": "Silicarb Atlas III Blueprint",
      "model": "Atlas III",
      "craft": "Silicarb Atlas III",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Atlas III Blueprint": 1,
        "Silicarb": 3000
      },
      "depth": 200
    },
    {
      "name": "Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Atlas IV",
      "specialization": null,
      "method": "Copy",
      "fee": 200000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Atlas III",
        "fee": 25000,
        "item": "T4 Ship Design Package",
        "count": 25
      },
      "depth": 100
    },
    {
      "name": "Ice Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Ice Atlas IV",
      "specialization": "water",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Water": 4000
      },
      "depth": 200
    },
    {
      "name": "Iron Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Iron Atlas IV",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Iron": 4000
      },
      "depth": 200
    },
    {
      "name": "Copper Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Copper Atlas IV",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Copper": 4000
      },
      "depth": 200
    },
    {
      "name": "Silicon Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Silicon Atlas IV",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Silicon": 4000
      },
      "depth": 200
    },
    {
      "name": "Carbon Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Carbon Atlas IV",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Carbon": 4000
      },
      "depth": 200
    },
    {
      "name": "Titanium Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Titanium Atlas IV",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Titanium": 4000
      },
      "depth": 200
    },
    {
      "name": "Silver Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Silver Atlas IV",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Silver": 4000
      },
      "depth": 200
    },
    {
      "name": "Gold Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Gold Atlas IV",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Gold": 4000
      },
      "depth": 200
    },
    {
      "name": "Uranium Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Uranium Atlas IV",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Uranium": 4000
      },
      "depth": 200
    },
    {
      "name": "Tin Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Tin Atlas IV",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Tin": 4000
      },
      "depth": 200
    },
    {
      "name": "Nickel Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Nickel Atlas IV",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Nickel": 4000
      },
      "depth": 200
    },
    {
      "name": "Steel Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Steel Atlas IV",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Steel": 4000
      },
      "depth": 200
    },
    {
      "name": "Titanium Steel Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Titanium Steel Atlas IV",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Titanium Steel": 4000
      },
      "depth": 200
    },
    {
      "name": "Bronze Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Bronze Atlas IV",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Bronze": 4000
      },
      "depth": 200
    },
    {
      "name": "Cupronickel Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Cupronickel Atlas IV",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Cupronickel": 4000
      },
      "depth": 200
    },
    {
      "name": "Invar Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Invar Atlas IV",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Invar": 4000
      },
      "depth": 200
    },
    {
      "name": "Silicarb Atlas IV Blueprint",
      "model": "Atlas IV",
      "craft": "Silicarb Atlas IV",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Atlas IV Blueprint": 1,
        "Silicarb": 4000
      },
      "depth": 200
    },
    {
      "name": "Swarmkeeper I Blueprint",
      "model": "Swarmkeeper I",
      "craft": "Swarmkeeper I",
      "specialization": null,
      "faction": "Veyra",
      "npcPrice": 1050000,
      "method": "Copy",
      "fee": 200000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "depth": 1000
    },
    {
      "name": "Pioneer I Blueprint",
      "model": "Pioneer I",
      "craft": "Pioneer I",
      "specialization": null,
      "faction": "Directorate",
      "npcPrice": 1050000,
      "method": "Copy",
      "fee": 200000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "depth": 1000
    },
    {
      "name": "Tender I Blueprint",
      "model": "Tender I",
      "craft": "Tender I",
      "specialization": null,
      "npcPrice": 300000,
      "method": "Copy",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "T4 Drone Design Package": 2
      },
      "depth": 50,
      "description": "A reusable refueling drone. Launch it from a station to deliver up to five fuel cartridges to your active ship. It returns to the launch station with any cartridges your ship could not accept."
    },
    {
      "name": "Wayfarer Blueprint",
      "model": "Wayfarer",
      "craft": "Wayfarer",
      "specialization": null,
      "npcPrice": 18750,
      "method": "Copy",
      "fee": 6250,
      "seconds": 21600,
      "requirements": {
        "T1 Ship Design Package": 5
      },
      "depth": 20
    },
    {
      "name": "Wayfarer II Blueprint",
      "model": "Wayfarer II",
      "craft": "Wayfarer II",
      "specialization": null,
      "method": "Copy",
      "fee": 12500,
      "seconds": 43200,
      "requirements": {
        "T2 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Wayfarer",
        "fee": 12500,
        "item": "T2 Ship Design Package",
        "count": 25
      },
      "depth": 20
    },
    {
      "name": "Wayfarer III Blueprint",
      "model": "Wayfarer III",
      "craft": "Wayfarer III",
      "specialization": null,
      "method": "Copy",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "T3 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Wayfarer II",
        "fee": 18750,
        "item": "T3 Ship Design Package",
        "count": 25
      },
      "depth": 20
    },
    {
      "name": "Wayfarer IV Blueprint",
      "model": "Wayfarer IV",
      "craft": "Wayfarer IV",
      "specialization": null,
      "method": "Copy",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Wayfarer III",
        "fee": 25000,
        "item": "T4 Ship Design Package",
        "count": 25
      },
      "depth": 20
    },
    {
      "name": "Dart I Blueprint",
      "model": "Dart I",
      "craft": "Dart I",
      "specialization": null,
      "npcPrice": 28125,
      "method": "Copy",
      "fee": 9375,
      "seconds": 21600,
      "requirements": {
        "T1 Ship Design Package": 5
      },
      "depth": 50
    },
    {
      "name": "Iron Dart I Blueprint",
      "model": "Dart I",
      "craft": "Iron Dart I",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Iron Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Iron Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Copper Dart I Blueprint",
      "model": "Dart I",
      "craft": "Copper Dart I",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Copper Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Copper Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Silicon Dart I Blueprint",
      "model": "Dart I",
      "craft": "Silicon Dart I",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Silicon Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Silicon Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Carbon Dart I Blueprint",
      "model": "Dart I",
      "craft": "Carbon Dart I",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Carbon Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Carbon Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Titanium Dart I Blueprint",
      "model": "Dart I",
      "craft": "Titanium Dart I",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Titanium Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Titanium Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Silver Dart I Blueprint",
      "model": "Dart I",
      "craft": "Silver Dart I",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Silver Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Silver Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Gold Dart I Blueprint",
      "model": "Dart I",
      "craft": "Gold Dart I",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Gold Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Gold Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Uranium Dart I Blueprint",
      "model": "Dart I",
      "craft": "Uranium Dart I",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 4687.5,
      "seconds": 86400,
      "requirements": {
        "Dart I Blueprint": 1,
        "Uranium Laser Head": 50
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Uranium Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Dart II Blueprint",
      "model": "Dart II",
      "craft": "Dart II",
      "specialization": null,
      "method": "Copy",
      "fee": 18750,
      "seconds": 43200,
      "requirements": {
        "T2 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Dart I",
        "fee": 12500,
        "item": "T2 Ship Design Package",
        "count": 25
      },
      "depth": 50
    },
    {
      "name": "Iron Dart II Blueprint",
      "model": "Dart II",
      "craft": "Iron Dart II",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Iron Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Iron Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Copper Dart II Blueprint",
      "model": "Dart II",
      "craft": "Copper Dart II",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Copper Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Copper Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Silicon Dart II Blueprint",
      "model": "Dart II",
      "craft": "Silicon Dart II",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Silicon Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Silicon Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Carbon Dart II Blueprint",
      "model": "Dart II",
      "craft": "Carbon Dart II",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Carbon Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Carbon Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Titanium Dart II Blueprint",
      "model": "Dart II",
      "craft": "Titanium Dart II",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Titanium Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Titanium Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Silver Dart II Blueprint",
      "model": "Dart II",
      "craft": "Silver Dart II",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Silver Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Silver Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Gold Dart II Blueprint",
      "model": "Dart II",
      "craft": "Gold Dart II",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Gold Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Gold Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Uranium Dart II Blueprint",
      "model": "Dart II",
      "craft": "Uranium Dart II",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Uranium Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Uranium Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Tin Dart II Blueprint",
      "model": "Dart II",
      "craft": "Tin Dart II",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Tin Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Tin Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Nickel Dart II Blueprint",
      "model": "Dart II",
      "craft": "Nickel Dart II",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Dart II Blueprint": 1,
        "Nickel Laser Head": 100
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T2 Nickel Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Dart III Blueprint",
      "model": "Dart III",
      "craft": "Dart III",
      "specialization": null,
      "method": "Copy",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "T3 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Dart II",
        "fee": 18750,
        "item": "T3 Ship Design Package",
        "count": 25
      },
      "depth": 50
    },
    {
      "name": "Iron Dart III Blueprint",
      "model": "Dart III",
      "craft": "Iron Dart III",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Iron Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Iron Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Copper Dart III Blueprint",
      "model": "Dart III",
      "craft": "Copper Dart III",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Copper Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Copper Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silicon Dart III Blueprint",
      "model": "Dart III",
      "craft": "Silicon Dart III",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Silicon Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Silicon Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Carbon Dart III Blueprint",
      "model": "Dart III",
      "craft": "Carbon Dart III",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Carbon Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Carbon Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Titanium Dart III Blueprint",
      "model": "Dart III",
      "craft": "Titanium Dart III",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Titanium Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Titanium Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silver Dart III Blueprint",
      "model": "Dart III",
      "craft": "Silver Dart III",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Silver Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Silver Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Gold Dart III Blueprint",
      "model": "Dart III",
      "craft": "Gold Dart III",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Gold Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Gold Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Uranium Dart III Blueprint",
      "model": "Dart III",
      "craft": "Uranium Dart III",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Uranium Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Uranium Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Tin Dart III Blueprint",
      "model": "Dart III",
      "craft": "Tin Dart III",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Tin Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Tin Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Nickel Dart III Blueprint",
      "model": "Dart III",
      "craft": "Nickel Dart III",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Nickel Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T3 Nickel Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Steel Dart III Blueprint",
      "model": "Dart III",
      "craft": "Steel Dart III",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Iron Laser Head": 150,
        "Carbon Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Veyran Steel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Titanium Steel Dart III Blueprint",
      "model": "Dart III",
      "craft": "Titanium Steel Dart III",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Iron Laser Head": 150,
        "Titanium Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Veyran Titanium Steel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Bronze Dart III Blueprint",
      "model": "Dart III",
      "craft": "Bronze Dart III",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Copper Laser Head": 150,
        "Tin Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Veyran Bronze Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Cupronickel Dart III Blueprint",
      "model": "Dart III",
      "craft": "Cupronickel Dart III",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Copper Laser Head": 150,
        "Nickel Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Veyran Cupronickel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Invar Dart III Blueprint",
      "model": "Dart III",
      "craft": "Invar Dart III",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Iron Laser Head": 150,
        "Nickel Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Veyran Invar Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silicarb Dart III Blueprint",
      "model": "Dart III",
      "craft": "Silicarb Dart III",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "Dart III Blueprint": 1,
        "Silicon Laser Head": 150,
        "Carbon Laser Head": 150
      },
      "depth": 50,
      "fixedLaser": {
        "name": "Veyran Silicarb Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Dart IV",
      "specialization": null,
      "method": "Copy",
      "fee": 75000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Dart III",
        "fee": 25000,
        "item": "T4 Ship Design Package",
        "count": 25
      },
      "depth": 50
    },
    {
      "name": "Iron Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Iron Dart IV",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Iron Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Iron Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Copper Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Copper Dart IV",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Copper Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Copper Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silicon Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Silicon Dart IV",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Silicon Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Silicon Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Carbon Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Carbon Dart IV",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Carbon Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Carbon Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Titanium Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Titanium Dart IV",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Titanium Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Titanium Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silver Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Silver Dart IV",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Silver Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Silver Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Gold Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Gold Dart IV",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Gold Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Gold Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Uranium Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Uranium Dart IV",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Uranium Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Uranium Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Tin Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Tin Dart IV",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Tin Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Tin Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Nickel Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Nickel Dart IV",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Nickel Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Nickel Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Steel Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Steel Dart IV",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Carbon Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Veyran Steel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Titanium Steel Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Titanium Steel Dart IV",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Titanium Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Veyran Titanium Steel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Bronze Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Bronze Dart IV",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Copper Laser Head": 200,
        "Tin Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Veyran Bronze Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Cupronickel Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Cupronickel Dart IV",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Copper Laser Head": 200,
        "Nickel Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Veyran Cupronickel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Invar Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Invar Dart IV",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Nickel Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Veyran Invar Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silicarb Dart IV Blueprint",
      "model": "Dart IV",
      "craft": "Silicarb Dart IV",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 37500,
      "seconds": 86400,
      "requirements": {
        "Dart IV Blueprint": 1,
        "Silicon Laser Head": 200,
        "Carbon Laser Head": 200
      },
      "depth": 50,
      "fixedLaser": {
        "name": "T4 Veyran Silicarb Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Porter Blueprint",
      "model": "Porter",
      "craft": "Porter",
      "specialization": null,
      "npcPrice": 18750,
      "method": "Copy",
      "fee": 6250,
      "seconds": 21600,
      "requirements": {
        "T1 Drone Design Package": 2
      },
      "depth": 150,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 30s per distance."
    },
    {
      "name": "Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Fuelless Porter",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 6250,
      "seconds": 21600,
      "requirements": {
        "T1 Drone Design Package": 2,
        "Liquid Hydrogen Cartridge": 50
      },
      "depth": 150,
      "description": "Carries up to 150 m³. Flies without fuel up to 25 distance per leg at 30s per distance."
    },
    {
      "name": "Ice Porter Blueprint",
      "model": "Porter",
      "craft": "Ice Porter",
      "specialization": "water",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Water": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. 30s per distance."
    },
    {
      "name": "Ice Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Ice Fuelless Porter",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Water": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Iron Porter Blueprint",
      "model": "Porter",
      "craft": "Iron Porter",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Iron": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. 30s per distance."
    },
    {
      "name": "Iron Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Iron Fuelless Porter",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Iron": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Copper Porter Blueprint",
      "model": "Porter",
      "craft": "Copper Porter",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Copper": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. 30s per distance."
    },
    {
      "name": "Copper Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Copper Fuelless Porter",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Copper": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Silicon Porter Blueprint",
      "model": "Porter",
      "craft": "Silicon Porter",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Silicon": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. 30s per distance."
    },
    {
      "name": "Silicon Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Silicon Fuelless Porter",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Silicon": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Carbon Porter Blueprint",
      "model": "Porter",
      "craft": "Carbon Porter",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Carbon": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. 30s per distance."
    },
    {
      "name": "Carbon Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Carbon Fuelless Porter",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Carbon": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Titanium Porter Blueprint",
      "model": "Porter",
      "craft": "Titanium Porter",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Titanium": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. 30s per distance."
    },
    {
      "name": "Titanium Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Titanium Fuelless Porter",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Titanium": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Silver Porter Blueprint",
      "model": "Porter",
      "craft": "Silver Porter",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Silver": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. 30s per distance."
    },
    {
      "name": "Silver Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Silver Fuelless Porter",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Silver": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Gold Porter Blueprint",
      "model": "Porter",
      "craft": "Gold Porter",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Gold": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. 30s per distance."
    },
    {
      "name": "Gold Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Gold Fuelless Porter",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Gold": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Uranium Porter Blueprint",
      "model": "Porter",
      "craft": "Uranium Porter",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Uranium": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. 30s per distance."
    },
    {
      "name": "Uranium Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Uranium Fuelless Porter",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Uranium": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Tin Porter Blueprint",
      "model": "Porter",
      "craft": "Tin Porter",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Tin": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. 30s per distance."
    },
    {
      "name": "Tin Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Tin Fuelless Porter",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Tin": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Nickel Porter Blueprint",
      "model": "Porter",
      "craft": "Nickel Porter",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Nickel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. 30s per distance."
    },
    {
      "name": "Nickel Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Nickel Fuelless Porter",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Nickel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Steel Porter Blueprint",
      "model": "Porter",
      "craft": "Steel Porter",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Steel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. 30s per distance."
    },
    {
      "name": "Steel Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Steel Fuelless Porter",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Steel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Titanium Steel Porter Blueprint",
      "model": "Porter",
      "craft": "Titanium Steel Porter",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Titanium Steel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. 30s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Titanium Steel Fuelless Porter",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Titanium Steel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Bronze Porter Blueprint",
      "model": "Porter",
      "craft": "Bronze Porter",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Bronze": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. 30s per distance."
    },
    {
      "name": "Bronze Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Bronze Fuelless Porter",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Bronze": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Cupronickel Porter Blueprint",
      "model": "Porter",
      "craft": "Cupronickel Porter",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Cupronickel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. 30s per distance."
    },
    {
      "name": "Cupronickel Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Cupronickel Fuelless Porter",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Cupronickel": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Invar Porter Blueprint",
      "model": "Porter",
      "craft": "Invar Porter",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Invar": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. 30s per distance."
    },
    {
      "name": "Invar Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Invar Fuelless Porter",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Invar": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Silicarb Porter Blueprint",
      "model": "Porter",
      "craft": "Silicarb Porter",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Porter Blueprint": 1,
        "Silicarb": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. 30s per distance."
    },
    {
      "name": "Silicarb Fuelless Porter Blueprint",
      "model": "Porter",
      "craft": "Silicarb Fuelless Porter",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter Blueprint": 1,
        "Silicarb": 500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Porter II Blueprint",
      "model": "Porter II",
      "craft": "Porter II",
      "specialization": null,
      "method": "Copy",
      "fee": 12500,
      "seconds": 43200,
      "requirements": {
        "T2 Drone Design Package": 2
      },
      "upgrade": {
        "source": "Porter",
        "fee": 12500,
        "item": "T2 Drone Design Package",
        "count": 25
      },
      "depth": 150,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 27.5s per distance."
    },
    {
      "name": "Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Fuelless Porter II",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 12500,
      "seconds": 43200,
      "requirements": {
        "T2 Drone Design Package": 2,
        "Liquid Hydrogen Cartridge": 100
      },
      "depth": 150,
      "description": "Carries up to 150 m³. Flies without fuel up to 30 distance per leg at 27.5s per distance."
    },
    {
      "name": "Ice Porter II Blueprint",
      "model": "Porter II",
      "craft": "Ice Porter II",
      "specialization": "water",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Water": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. 27.5s per distance."
    },
    {
      "name": "Ice Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Ice Fuelless Porter II",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Water": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Iron Porter II Blueprint",
      "model": "Porter II",
      "craft": "Iron Porter II",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Iron": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. 27.5s per distance."
    },
    {
      "name": "Iron Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Iron Fuelless Porter II",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Iron": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Copper Porter II Blueprint",
      "model": "Porter II",
      "craft": "Copper Porter II",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Copper": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. 27.5s per distance."
    },
    {
      "name": "Copper Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Copper Fuelless Porter II",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Copper": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Silicon Porter II Blueprint",
      "model": "Porter II",
      "craft": "Silicon Porter II",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Silicon": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. 27.5s per distance."
    },
    {
      "name": "Silicon Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Silicon Fuelless Porter II",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Silicon": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Carbon Porter II Blueprint",
      "model": "Porter II",
      "craft": "Carbon Porter II",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Carbon": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. 27.5s per distance."
    },
    {
      "name": "Carbon Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Carbon Fuelless Porter II",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Carbon": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Titanium Porter II Blueprint",
      "model": "Porter II",
      "craft": "Titanium Porter II",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Titanium": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. 27.5s per distance."
    },
    {
      "name": "Titanium Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Titanium Fuelless Porter II",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Titanium": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Silver Porter II Blueprint",
      "model": "Porter II",
      "craft": "Silver Porter II",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Silver": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. 27.5s per distance."
    },
    {
      "name": "Silver Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Silver Fuelless Porter II",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Silver": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Gold Porter II Blueprint",
      "model": "Porter II",
      "craft": "Gold Porter II",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Gold": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. 27.5s per distance."
    },
    {
      "name": "Gold Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Gold Fuelless Porter II",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Gold": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Uranium Porter II Blueprint",
      "model": "Porter II",
      "craft": "Uranium Porter II",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Uranium": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. 27.5s per distance."
    },
    {
      "name": "Uranium Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Uranium Fuelless Porter II",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Uranium": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Tin Porter II Blueprint",
      "model": "Porter II",
      "craft": "Tin Porter II",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Tin": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. 27.5s per distance."
    },
    {
      "name": "Tin Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Tin Fuelless Porter II",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Tin": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Nickel Porter II Blueprint",
      "model": "Porter II",
      "craft": "Nickel Porter II",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Nickel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. 27.5s per distance."
    },
    {
      "name": "Nickel Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Nickel Fuelless Porter II",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Nickel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Steel Porter II Blueprint",
      "model": "Porter II",
      "craft": "Steel Porter II",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Steel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. 27.5s per distance."
    },
    {
      "name": "Steel Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Steel Fuelless Porter II",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Steel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Titanium Steel Porter II Blueprint",
      "model": "Porter II",
      "craft": "Titanium Steel Porter II",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Titanium Steel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. 27.5s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Titanium Steel Fuelless Porter II",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Titanium Steel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Bronze Porter II Blueprint",
      "model": "Porter II",
      "craft": "Bronze Porter II",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Bronze": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. 27.5s per distance."
    },
    {
      "name": "Bronze Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Bronze Fuelless Porter II",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Bronze": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Cupronickel Porter II Blueprint",
      "model": "Porter II",
      "craft": "Cupronickel Porter II",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Cupronickel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. 27.5s per distance."
    },
    {
      "name": "Cupronickel Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Cupronickel Fuelless Porter II",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Cupronickel": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Invar Porter II Blueprint",
      "model": "Porter II",
      "craft": "Invar Porter II",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Invar": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. 27.5s per distance."
    },
    {
      "name": "Invar Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Invar Fuelless Porter II",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Invar": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Silicarb Porter II Blueprint",
      "model": "Porter II",
      "craft": "Silicarb Porter II",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Porter II Blueprint": 1,
        "Silicarb": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. 27.5s per distance."
    },
    {
      "name": "Silicarb Fuelless Porter II Blueprint",
      "model": "Porter II",
      "craft": "Silicarb Fuelless Porter II",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter II Blueprint": 1,
        "Silicarb": 1000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Porter III Blueprint",
      "model": "Porter III",
      "craft": "Porter III",
      "specialization": null,
      "method": "Copy",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "T3 Drone Design Package": 2
      },
      "upgrade": {
        "source": "Porter II",
        "fee": 18750,
        "item": "T3 Drone Design Package",
        "count": 25
      },
      "depth": 150,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 25s per distance."
    },
    {
      "name": "Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Fuelless Porter III",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "T3 Drone Design Package": 2,
        "Liquid Hydrogen Cartridge": 150
      },
      "depth": 150,
      "description": "Carries up to 150 m³. Flies without fuel up to 35 distance per leg at 25s per distance."
    },
    {
      "name": "Ice Porter III Blueprint",
      "model": "Porter III",
      "craft": "Ice Porter III",
      "specialization": "water",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Water": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. 25s per distance."
    },
    {
      "name": "Ice Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Ice Fuelless Porter III",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Water": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Iron Porter III Blueprint",
      "model": "Porter III",
      "craft": "Iron Porter III",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Iron": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. 25s per distance."
    },
    {
      "name": "Iron Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Iron Fuelless Porter III",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Iron": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Copper Porter III Blueprint",
      "model": "Porter III",
      "craft": "Copper Porter III",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Copper": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. 25s per distance."
    },
    {
      "name": "Copper Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Copper Fuelless Porter III",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Copper": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Silicon Porter III Blueprint",
      "model": "Porter III",
      "craft": "Silicon Porter III",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Silicon": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. 25s per distance."
    },
    {
      "name": "Silicon Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Silicon Fuelless Porter III",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Silicon": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Carbon Porter III Blueprint",
      "model": "Porter III",
      "craft": "Carbon Porter III",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Carbon": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. 25s per distance."
    },
    {
      "name": "Carbon Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Carbon Fuelless Porter III",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Carbon": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Titanium Porter III Blueprint",
      "model": "Porter III",
      "craft": "Titanium Porter III",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Titanium": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. 25s per distance."
    },
    {
      "name": "Titanium Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Titanium Fuelless Porter III",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Titanium": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Silver Porter III Blueprint",
      "model": "Porter III",
      "craft": "Silver Porter III",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Silver": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. 25s per distance."
    },
    {
      "name": "Silver Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Silver Fuelless Porter III",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Silver": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Gold Porter III Blueprint",
      "model": "Porter III",
      "craft": "Gold Porter III",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Gold": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. 25s per distance."
    },
    {
      "name": "Gold Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Gold Fuelless Porter III",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Gold": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Uranium Porter III Blueprint",
      "model": "Porter III",
      "craft": "Uranium Porter III",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Uranium": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. 25s per distance."
    },
    {
      "name": "Uranium Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Uranium Fuelless Porter III",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Uranium": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Tin Porter III Blueprint",
      "model": "Porter III",
      "craft": "Tin Porter III",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Tin": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. 25s per distance."
    },
    {
      "name": "Tin Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Tin Fuelless Porter III",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Tin": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Nickel Porter III Blueprint",
      "model": "Porter III",
      "craft": "Nickel Porter III",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Nickel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. 25s per distance."
    },
    {
      "name": "Nickel Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Nickel Fuelless Porter III",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Nickel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Steel Porter III Blueprint",
      "model": "Porter III",
      "craft": "Steel Porter III",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Steel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. 25s per distance."
    },
    {
      "name": "Steel Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Steel Fuelless Porter III",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Steel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Titanium Steel Porter III Blueprint",
      "model": "Porter III",
      "craft": "Titanium Steel Porter III",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Titanium Steel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. 25s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Titanium Steel Fuelless Porter III",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Titanium Steel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Bronze Porter III Blueprint",
      "model": "Porter III",
      "craft": "Bronze Porter III",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Bronze": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. 25s per distance."
    },
    {
      "name": "Bronze Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Bronze Fuelless Porter III",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Bronze": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Cupronickel Porter III Blueprint",
      "model": "Porter III",
      "craft": "Cupronickel Porter III",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Cupronickel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. 25s per distance."
    },
    {
      "name": "Cupronickel Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Cupronickel Fuelless Porter III",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Cupronickel": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Invar Porter III Blueprint",
      "model": "Porter III",
      "craft": "Invar Porter III",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Invar": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. 25s per distance."
    },
    {
      "name": "Invar Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Invar Fuelless Porter III",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Invar": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Silicarb Porter III Blueprint",
      "model": "Porter III",
      "craft": "Silicarb Porter III",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Porter III Blueprint": 1,
        "Silicarb": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. 25s per distance."
    },
    {
      "name": "Silicarb Fuelless Porter III Blueprint",
      "model": "Porter III",
      "craft": "Silicarb Fuelless Porter III",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter III Blueprint": 1,
        "Silicarb": 1500
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Porter IV",
      "specialization": null,
      "method": "Copy",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "T4 Drone Design Package": 2
      },
      "upgrade": {
        "source": "Porter III",
        "fee": 25000,
        "item": "T4 Drone Design Package",
        "count": 25
      },
      "depth": 150,
      "description": "A reusable shuttle that carries up to 150 m³ of cargo between stations. Remotely operated, not flyable. Holds 5 Liquid Hydrogen Cartridges and uses 1% cartridge charge per distance. Travel time: 22.5s per distance."
    },
    {
      "name": "Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Fuelless Porter IV",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "T4 Drone Design Package": 2,
        "Liquid Hydrogen Cartridge": 200
      },
      "depth": 150,
      "description": "Carries up to 150 m³. Flies without fuel up to 40 distance per leg at 22.5s per distance."
    },
    {
      "name": "Ice Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Ice Porter IV",
      "specialization": "water",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Water": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. 22.5s per distance."
    },
    {
      "name": "Ice Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Ice Fuelless Porter IV",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Water": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Ice or refined Water only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Iron Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Iron Porter IV",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Iron": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. 22.5s per distance."
    },
    {
      "name": "Iron Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Iron Fuelless Porter IV",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Iron": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Iron ore or refined Iron only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Copper Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Copper Porter IV",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Copper": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. 22.5s per distance."
    },
    {
      "name": "Copper Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Copper Fuelless Porter IV",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Copper": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Copper ore or refined Copper only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Silicon Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Silicon Porter IV",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Silicon": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. 22.5s per distance."
    },
    {
      "name": "Silicon Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Silicon Fuelless Porter IV",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Silicon": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Carbon Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Carbon Porter IV",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Carbon": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. 22.5s per distance."
    },
    {
      "name": "Carbon Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Carbon Fuelless Porter IV",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Carbon": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Titanium Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Titanium Porter IV",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Titanium": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. 22.5s per distance."
    },
    {
      "name": "Titanium Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Titanium Fuelless Porter IV",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Titanium": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Silver Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Silver Porter IV",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Silver": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. 22.5s per distance."
    },
    {
      "name": "Silver Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Silver Fuelless Porter IV",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Silver": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silver ore or refined Silver only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Gold Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Gold Porter IV",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Gold": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. 22.5s per distance."
    },
    {
      "name": "Gold Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Gold Fuelless Porter IV",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Gold": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Gold ore or refined Gold only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Uranium Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Uranium Porter IV",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Uranium": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. 22.5s per distance."
    },
    {
      "name": "Uranium Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Uranium Fuelless Porter IV",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Uranium": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Tin Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Tin Porter IV",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Tin": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. 22.5s per distance."
    },
    {
      "name": "Tin Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Tin Fuelless Porter IV",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Tin": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Tin ore or refined Tin only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Nickel Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Nickel Porter IV",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Nickel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. 22.5s per distance."
    },
    {
      "name": "Nickel Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Nickel Fuelless Porter IV",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Nickel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Steel Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Steel Porter IV",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Steel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. 22.5s per distance."
    },
    {
      "name": "Steel Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Steel Fuelless Porter IV",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Steel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Steel ore or refined Steel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Titanium Steel Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Titanium Steel Porter IV",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Titanium Steel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. 22.5s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Titanium Steel Fuelless Porter IV",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Titanium Steel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Bronze Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Bronze Porter IV",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Bronze": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. 22.5s per distance."
    },
    {
      "name": "Bronze Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Bronze Fuelless Porter IV",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Bronze": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Cupronickel Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Cupronickel Porter IV",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Cupronickel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. 22.5s per distance."
    },
    {
      "name": "Cupronickel Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Cupronickel Fuelless Porter IV",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Cupronickel": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Invar Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Invar Porter IV",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Invar": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. 22.5s per distance."
    },
    {
      "name": "Invar Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Invar Fuelless Porter IV",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Invar": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Invar ore or refined Invar only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Silicarb Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Silicarb Porter IV",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Porter IV Blueprint": 1,
        "Silicarb": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. 22.5s per distance."
    },
    {
      "name": "Silicarb Fuelless Porter IV Blueprint",
      "model": "Porter IV",
      "craft": "Silicarb Fuelless Porter IV",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Porter IV Blueprint": 1,
        "Silicarb": 2000
      },
      "depth": 300,
      "description": "Carries up to 300 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Boomerang",
      "specialization": null,
      "npcPrice": 18750,
      "method": "Copy",
      "fee": 6250,
      "seconds": 21600,
      "requirements": {
        "T1 Drone Design Package": 2
      },
      "depth": 200,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 30s per distance."
    },
    {
      "name": "Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Fuelless Boomerang",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 6250,
      "seconds": 21600,
      "requirements": {
        "T1 Drone Design Package": 2,
        "Nuclear Fuel Cartridge": 50
      },
      "depth": 200,
      "description": "Carries up to 200 m³. Flies without fuel up to 25 distance per leg at 30s per distance."
    },
    {
      "name": "Ice Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Ice Boomerang",
      "specialization": "water",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Water": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. 30s per distance."
    },
    {
      "name": "Ice Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Ice Fuelless Boomerang",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Water": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Iron Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Iron Boomerang",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Iron": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. 30s per distance."
    },
    {
      "name": "Iron Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Iron Fuelless Boomerang",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Iron": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Copper Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Copper Boomerang",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Copper": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. 30s per distance."
    },
    {
      "name": "Copper Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Copper Fuelless Boomerang",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Copper": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Silicon Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Silicon Boomerang",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Silicon": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. 30s per distance."
    },
    {
      "name": "Silicon Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Silicon Fuelless Boomerang",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Silicon": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Carbon Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Carbon Boomerang",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Carbon": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. 30s per distance."
    },
    {
      "name": "Carbon Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Carbon Fuelless Boomerang",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Carbon": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Titanium Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Titanium Boomerang",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Titanium": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. 30s per distance."
    },
    {
      "name": "Titanium Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Titanium Fuelless Boomerang",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Titanium": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Silver Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Silver Boomerang",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Silver": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. 30s per distance."
    },
    {
      "name": "Silver Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Silver Fuelless Boomerang",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Silver": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Gold Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Gold Boomerang",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Gold": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. 30s per distance."
    },
    {
      "name": "Gold Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Gold Fuelless Boomerang",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Gold": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Uranium Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Uranium Boomerang",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Uranium": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. 30s per distance."
    },
    {
      "name": "Uranium Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Uranium Fuelless Boomerang",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Uranium": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Tin Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Tin Boomerang",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Tin": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. 30s per distance."
    },
    {
      "name": "Tin Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Tin Fuelless Boomerang",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Tin": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Nickel Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Nickel Boomerang",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Nickel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. 30s per distance."
    },
    {
      "name": "Nickel Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Nickel Fuelless Boomerang",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Nickel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Steel Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Steel Boomerang",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Steel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. 30s per distance."
    },
    {
      "name": "Steel Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Steel Fuelless Boomerang",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Steel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Titanium Steel Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Titanium Steel Boomerang",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Titanium Steel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. 30s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Titanium Steel Fuelless Boomerang",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Titanium Steel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Bronze Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Bronze Boomerang",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Bronze": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. 30s per distance."
    },
    {
      "name": "Bronze Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Bronze Fuelless Boomerang",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Bronze": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Cupronickel Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Cupronickel Boomerang",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Cupronickel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. 30s per distance."
    },
    {
      "name": "Cupronickel Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Cupronickel Fuelless Boomerang",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Cupronickel": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Invar Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Invar Boomerang",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Invar": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. 30s per distance."
    },
    {
      "name": "Invar Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Invar Fuelless Boomerang",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Invar": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Silicarb Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Silicarb Boomerang",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Boomerang Blueprint": 1,
        "Silicarb": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. 30s per distance."
    },
    {
      "name": "Silicarb Fuelless Boomerang Blueprint",
      "model": "Boomerang",
      "craft": "Silicarb Fuelless Boomerang",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 3125,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang Blueprint": 1,
        "Silicarb": 500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 25 distance per leg. 30s per distance."
    },
    {
      "name": "Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Boomerang II",
      "specialization": null,
      "method": "Copy",
      "fee": 12500,
      "seconds": 43200,
      "requirements": {
        "T2 Drone Design Package": 2
      },
      "upgrade": {
        "source": "Boomerang",
        "fee": 12500,
        "item": "T2 Drone Design Package",
        "count": 25
      },
      "depth": 200,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 27.5s per distance."
    },
    {
      "name": "Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Fuelless Boomerang II",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 12500,
      "seconds": 43200,
      "requirements": {
        "T2 Drone Design Package": 2,
        "Nuclear Fuel Cartridge": 100
      },
      "depth": 200,
      "description": "Carries up to 200 m³. Flies without fuel up to 30 distance per leg at 27.5s per distance."
    },
    {
      "name": "Ice Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Ice Boomerang II",
      "specialization": "water",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Water": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. 27.5s per distance."
    },
    {
      "name": "Ice Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Ice Fuelless Boomerang II",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Water": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Iron Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Iron Boomerang II",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Iron": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. 27.5s per distance."
    },
    {
      "name": "Iron Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Iron Fuelless Boomerang II",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Iron": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Copper Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Copper Boomerang II",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Copper": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. 27.5s per distance."
    },
    {
      "name": "Copper Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Copper Fuelless Boomerang II",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Copper": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Silicon Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Silicon Boomerang II",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Silicon": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. 27.5s per distance."
    },
    {
      "name": "Silicon Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Silicon Fuelless Boomerang II",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Silicon": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Carbon Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Carbon Boomerang II",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Carbon": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. 27.5s per distance."
    },
    {
      "name": "Carbon Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Carbon Fuelless Boomerang II",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Carbon": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Titanium Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Titanium Boomerang II",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Titanium": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. 27.5s per distance."
    },
    {
      "name": "Titanium Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Titanium Fuelless Boomerang II",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Titanium": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Silver Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Silver Boomerang II",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Silver": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. 27.5s per distance."
    },
    {
      "name": "Silver Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Silver Fuelless Boomerang II",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Silver": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Gold Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Gold Boomerang II",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Gold": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. 27.5s per distance."
    },
    {
      "name": "Gold Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Gold Fuelless Boomerang II",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Gold": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Uranium Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Uranium Boomerang II",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Uranium": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. 27.5s per distance."
    },
    {
      "name": "Uranium Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Uranium Fuelless Boomerang II",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Uranium": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Tin Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Tin Boomerang II",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Tin": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. 27.5s per distance."
    },
    {
      "name": "Tin Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Tin Fuelless Boomerang II",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Tin": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Nickel Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Nickel Boomerang II",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Nickel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. 27.5s per distance."
    },
    {
      "name": "Nickel Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Nickel Fuelless Boomerang II",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Nickel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Steel Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Steel Boomerang II",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Steel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. 27.5s per distance."
    },
    {
      "name": "Steel Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Steel Fuelless Boomerang II",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Steel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Titanium Steel Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Titanium Steel Boomerang II",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Titanium Steel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. 27.5s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Titanium Steel Fuelless Boomerang II",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Titanium Steel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Bronze Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Bronze Boomerang II",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Bronze": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. 27.5s per distance."
    },
    {
      "name": "Bronze Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Bronze Fuelless Boomerang II",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Bronze": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Cupronickel Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Cupronickel Boomerang II",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Cupronickel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. 27.5s per distance."
    },
    {
      "name": "Cupronickel Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Cupronickel Fuelless Boomerang II",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Cupronickel": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Invar Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Invar Boomerang II",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Invar": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. 27.5s per distance."
    },
    {
      "name": "Invar Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Invar Fuelless Boomerang II",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Invar": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Silicarb Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Silicarb Boomerang II",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Boomerang II Blueprint": 1,
        "Silicarb": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. 27.5s per distance."
    },
    {
      "name": "Silicarb Fuelless Boomerang II Blueprint",
      "model": "Boomerang II",
      "craft": "Silicarb Fuelless Boomerang II",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 6250,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang II Blueprint": 1,
        "Silicarb": 1000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 30 distance per leg. 27.5s per distance."
    },
    {
      "name": "Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Boomerang III",
      "specialization": null,
      "method": "Copy",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "T3 Drone Design Package": 2
      },
      "upgrade": {
        "source": "Boomerang II",
        "fee": 18750,
        "item": "T3 Drone Design Package",
        "count": 25
      },
      "depth": 200,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 25s per distance."
    },
    {
      "name": "Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Fuelless Boomerang III",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 18750,
      "seconds": 86400,
      "requirements": {
        "T3 Drone Design Package": 2,
        "Nuclear Fuel Cartridge": 150
      },
      "depth": 200,
      "description": "Carries up to 200 m³. Flies without fuel up to 35 distance per leg at 25s per distance."
    },
    {
      "name": "Ice Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Ice Boomerang III",
      "specialization": "water",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Water": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. 25s per distance."
    },
    {
      "name": "Ice Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Ice Fuelless Boomerang III",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Water": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Iron Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Iron Boomerang III",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Iron": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. 25s per distance."
    },
    {
      "name": "Iron Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Iron Fuelless Boomerang III",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Iron": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Copper Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Copper Boomerang III",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Copper": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. 25s per distance."
    },
    {
      "name": "Copper Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Copper Fuelless Boomerang III",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Copper": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Silicon Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Silicon Boomerang III",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Silicon": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. 25s per distance."
    },
    {
      "name": "Silicon Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Silicon Fuelless Boomerang III",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Silicon": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Carbon Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Carbon Boomerang III",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Carbon": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. 25s per distance."
    },
    {
      "name": "Carbon Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Carbon Fuelless Boomerang III",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Carbon": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Titanium Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Titanium Boomerang III",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Titanium": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. 25s per distance."
    },
    {
      "name": "Titanium Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Titanium Fuelless Boomerang III",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Titanium": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Silver Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Silver Boomerang III",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Silver": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. 25s per distance."
    },
    {
      "name": "Silver Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Silver Fuelless Boomerang III",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Silver": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Gold Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Gold Boomerang III",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Gold": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. 25s per distance."
    },
    {
      "name": "Gold Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Gold Fuelless Boomerang III",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Gold": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Uranium Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Uranium Boomerang III",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Uranium": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. 25s per distance."
    },
    {
      "name": "Uranium Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Uranium Fuelless Boomerang III",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Uranium": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Tin Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Tin Boomerang III",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Tin": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. 25s per distance."
    },
    {
      "name": "Tin Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Tin Fuelless Boomerang III",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Tin": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Nickel Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Nickel Boomerang III",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Nickel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. 25s per distance."
    },
    {
      "name": "Nickel Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Nickel Fuelless Boomerang III",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Nickel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Steel Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Steel Boomerang III",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Steel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. 25s per distance."
    },
    {
      "name": "Steel Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Steel Fuelless Boomerang III",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Steel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Titanium Steel Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Titanium Steel Boomerang III",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Titanium Steel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. 25s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Titanium Steel Fuelless Boomerang III",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Titanium Steel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Bronze Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Bronze Boomerang III",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Bronze": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. 25s per distance."
    },
    {
      "name": "Bronze Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Bronze Fuelless Boomerang III",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Bronze": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Cupronickel Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Cupronickel Boomerang III",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Cupronickel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. 25s per distance."
    },
    {
      "name": "Cupronickel Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Cupronickel Fuelless Boomerang III",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Cupronickel": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Invar Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Invar Boomerang III",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Invar": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. 25s per distance."
    },
    {
      "name": "Invar Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Invar Fuelless Boomerang III",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Invar": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Silicarb Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Silicarb Boomerang III",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Boomerang III Blueprint": 1,
        "Silicarb": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. 25s per distance."
    },
    {
      "name": "Silicarb Fuelless Boomerang III Blueprint",
      "model": "Boomerang III",
      "craft": "Silicarb Fuelless Boomerang III",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 9375,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang III Blueprint": 1,
        "Silicarb": 1500
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 35 distance per leg. 25s per distance."
    },
    {
      "name": "Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Boomerang IV",
      "specialization": null,
      "method": "Copy",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "T4 Drone Design Package": 2
      },
      "upgrade": {
        "source": "Boomerang III",
        "fee": 25000,
        "item": "T4 Drone Design Package",
        "count": 25
      },
      "depth": 200,
      "description": "A reusable courier that delivers up to 200 m³ of refined materials to a project, then returns to its launch station. Remotely operated, not flyable. Holds 5 Nuclear Fuel Cartridges and uses 1% cartridge charge per distance. Travel time: 22.5s per distance."
    },
    {
      "name": "Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Fuelless Boomerang IV",
      "specialization": "fuelless",
      "method": "Copy",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "T4 Drone Design Package": 2,
        "Nuclear Fuel Cartridge": 200
      },
      "depth": 200,
      "description": "Carries up to 200 m³. Flies without fuel up to 40 distance per leg at 22.5s per distance."
    },
    {
      "name": "Ice Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Ice Boomerang IV",
      "specialization": "water",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Water": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. 22.5s per distance."
    },
    {
      "name": "Ice Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Ice Fuelless Boomerang IV",
      "specialization": "fuelless_water",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Water": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Ice or refined Water only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Iron Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Iron Boomerang IV",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Iron": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. 22.5s per distance."
    },
    {
      "name": "Iron Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Iron Fuelless Boomerang IV",
      "specialization": "fuelless_iron",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Iron": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Iron ore or refined Iron only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Copper Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Copper Boomerang IV",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Copper": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. 22.5s per distance."
    },
    {
      "name": "Copper Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Copper Fuelless Boomerang IV",
      "specialization": "fuelless_copper",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Copper": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Copper ore or refined Copper only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Silicon Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Silicon Boomerang IV",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Silicon": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. 22.5s per distance."
    },
    {
      "name": "Silicon Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Silicon Fuelless Boomerang IV",
      "specialization": "fuelless_silicon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Silicon": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicon ore or refined Silicon only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Carbon Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Carbon Boomerang IV",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Carbon": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. 22.5s per distance."
    },
    {
      "name": "Carbon Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Carbon Fuelless Boomerang IV",
      "specialization": "fuelless_carbon",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Carbon": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Carbon ore or refined Carbon only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Titanium Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Titanium Boomerang IV",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Titanium": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. 22.5s per distance."
    },
    {
      "name": "Titanium Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Titanium Fuelless Boomerang IV",
      "specialization": "fuelless_titanium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Titanium": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium ore or refined Titanium only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Silver Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Silver Boomerang IV",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Silver": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. 22.5s per distance."
    },
    {
      "name": "Silver Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Silver Fuelless Boomerang IV",
      "specialization": "fuelless_silver",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Silver": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silver ore or refined Silver only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Gold Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Gold Boomerang IV",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Gold": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. 22.5s per distance."
    },
    {
      "name": "Gold Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Gold Fuelless Boomerang IV",
      "specialization": "fuelless_gold",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Gold": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Gold ore or refined Gold only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Uranium Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Uranium Boomerang IV",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Uranium": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. 22.5s per distance."
    },
    {
      "name": "Uranium Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Uranium Fuelless Boomerang IV",
      "specialization": "fuelless_uranium",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Uranium": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Uranium ore or refined Uranium only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Tin Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Tin Boomerang IV",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Tin": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. 22.5s per distance."
    },
    {
      "name": "Tin Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Tin Fuelless Boomerang IV",
      "specialization": "fuelless_tin",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Tin": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Tin ore or refined Tin only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Nickel Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Nickel Boomerang IV",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Nickel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. 22.5s per distance."
    },
    {
      "name": "Nickel Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Nickel Fuelless Boomerang IV",
      "specialization": "fuelless_nickel",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Nickel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Nickel ore or refined Nickel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Steel Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Steel Boomerang IV",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Steel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. 22.5s per distance."
    },
    {
      "name": "Steel Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Steel Fuelless Boomerang IV",
      "specialization": "fuelless_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Steel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Steel ore or refined Steel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Titanium Steel Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Titanium Steel Boomerang IV",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Titanium Steel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. 22.5s per distance."
    },
    {
      "name": "Titanium Steel Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Titanium Steel Fuelless Boomerang IV",
      "specialization": "fuelless_titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Titanium Steel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Titanium Steel ore or refined Titanium Steel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Bronze Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Bronze Boomerang IV",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Bronze": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. 22.5s per distance."
    },
    {
      "name": "Bronze Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Bronze Fuelless Boomerang IV",
      "specialization": "fuelless_bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Bronze": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Bronze ore or refined Bronze only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Cupronickel Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Cupronickel Boomerang IV",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Cupronickel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. 22.5s per distance."
    },
    {
      "name": "Cupronickel Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Cupronickel Fuelless Boomerang IV",
      "specialization": "fuelless_cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Cupronickel": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Cupronickel ore or refined Cupronickel only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Invar Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Invar Boomerang IV",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Invar": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. 22.5s per distance."
    },
    {
      "name": "Invar Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Invar Fuelless Boomerang IV",
      "specialization": "fuelless_invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Invar": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Invar ore or refined Invar only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Silicarb Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Silicarb Boomerang IV",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Boomerang IV Blueprint": 1,
        "Silicarb": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. 22.5s per distance."
    },
    {
      "name": "Silicarb Fuelless Boomerang IV Blueprint",
      "model": "Boomerang IV",
      "craft": "Silicarb Fuelless Boomerang IV",
      "specialization": "fuelless_silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 12500,
      "seconds": 86400,
      "requirements": {
        "Fuelless Boomerang IV Blueprint": 1,
        "Silicarb": 2000
      },
      "depth": 400,
      "description": "Carries up to 400 m³ of Silicarb ore or refined Silicarb only. Flies without fuel up to 40 distance per leg. 22.5s per distance."
    },
    {
      "name": "Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Narwhal I",
      "specialization": null,
      "npcPrice": 75000,
      "method": "Copy",
      "fee": 15000,
      "seconds": 21600,
      "requirements": {
        "T1 Ship Design Package": 5
      },
      "depth": 200
    },
    {
      "name": "Iron Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Iron Narwhal I",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Iron Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Iron Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Copper Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Copper Narwhal I",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Copper Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Copper Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Silicon Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Silicon Narwhal I",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Silicon Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Silicon Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Carbon Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Carbon Narwhal I",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Carbon Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Carbon Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Titanium Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Titanium Narwhal I",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Titanium Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Titanium Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Silver Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Silver Narwhal I",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Silver Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Silver Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Gold Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Gold Narwhal I",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Gold Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Gold Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Uranium Narwhal I Blueprint",
      "model": "Narwhal I",
      "craft": "Uranium Narwhal I",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 7500,
      "seconds": 86400,
      "requirements": {
        "Narwhal I Blueprint": 1,
        "Uranium Laser Head": 50
      },
      "depth": 200,
      "fixedLaser": {
        "name": "Uranium Mining Laser",
        "rate": 0.125
      }
    },
    {
      "name": "Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Narwhal II",
      "specialization": null,
      "npcPrice": 225000,
      "method": "Copy",
      "fee": 50000,
      "seconds": 43200,
      "requirements": {
        "T2 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Narwhal I",
        "fee": 12500,
        "item": "T2 Ship Design Package",
        "count": 25
      },
      "depth": 300
    },
    {
      "name": "Iron Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Iron Narwhal II",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Iron Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Iron Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Copper Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Copper Narwhal II",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Copper Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Copper Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Silicon Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Silicon Narwhal II",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Silicon Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Silicon Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Carbon Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Carbon Narwhal II",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Carbon Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Carbon Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Titanium Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Titanium Narwhal II",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Titanium Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Titanium Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Silver Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Silver Narwhal II",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Silver Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Silver Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Gold Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Gold Narwhal II",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Gold Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Gold Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Uranium Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Uranium Narwhal II",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Uranium Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Uranium Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Tin Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Tin Narwhal II",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Tin Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Tin Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Nickel Narwhal II Blueprint",
      "model": "Narwhal II",
      "craft": "Nickel Narwhal II",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 25000,
      "seconds": 86400,
      "requirements": {
        "Narwhal II Blueprint": 1,
        "Nickel Laser Head": 100
      },
      "depth": 300,
      "fixedLaser": {
        "name": "T2 Nickel Mining Laser",
        "rate": 0.1875
      }
    },
    {
      "name": "Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Narwhal III",
      "specialization": null,
      "method": "Copy",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "T3 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Narwhal II",
        "fee": 18750,
        "item": "T3 Ship Design Package",
        "count": 25
      },
      "depth": 400
    },
    {
      "name": "Iron Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Iron Narwhal III",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Iron Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Iron Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Copper Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Copper Narwhal III",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Copper Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Copper Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silicon Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Silicon Narwhal III",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Silicon Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Silicon Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Carbon Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Carbon Narwhal III",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Carbon Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Carbon Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Titanium Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Titanium Narwhal III",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Titanium Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Titanium Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silver Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Silver Narwhal III",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Silver Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Silver Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Gold Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Gold Narwhal III",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Gold Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Gold Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Uranium Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Uranium Narwhal III",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Uranium Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Uranium Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Tin Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Tin Narwhal III",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Tin Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Tin Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Nickel Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Nickel Narwhal III",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Nickel Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "T3 Nickel Mining Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Steel Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Steel Narwhal III",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Iron Laser Head": 150,
        "Carbon Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "Veyran Steel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Titanium Steel Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Titanium Steel Narwhal III",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Iron Laser Head": 150,
        "Titanium Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "Veyran Titanium Steel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Bronze Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Bronze Narwhal III",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Copper Laser Head": 150,
        "Tin Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "Veyran Bronze Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Cupronickel Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Cupronickel Narwhal III",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Copper Laser Head": 150,
        "Nickel Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "Veyran Cupronickel Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Invar Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Invar Narwhal III",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Iron Laser Head": 150,
        "Nickel Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "Veyran Invar Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Silicarb Narwhal III Blueprint",
      "model": "Narwhal III",
      "craft": "Silicarb Narwhal III",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {
        "Narwhal III Blueprint": 1,
        "Silicon Laser Head": 150,
        "Carbon Laser Head": 150
      },
      "depth": 400,
      "fixedLaser": {
        "name": "Veyran Silicarb Laser",
        "rate": 0.25
      }
    },
    {
      "name": "Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Narwhal IV",
      "specialization": null,
      "method": "Copy",
      "fee": 200000,
      "seconds": 86400,
      "requirements": {
        "T4 Ship Design Package": 5
      },
      "upgrade": {
        "source": "Narwhal III",
        "fee": 25000,
        "item": "T4 Ship Design Package",
        "count": 25
      },
      "depth": 500
    },
    {
      "name": "Iron Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Iron Narwhal IV",
      "specialization": "iron",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Iron Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Iron Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Copper Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Copper Narwhal IV",
      "specialization": "copper",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Copper Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Copper Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silicon Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Silicon Narwhal IV",
      "specialization": "silicon",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Silicon Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Silicon Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Carbon Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Carbon Narwhal IV",
      "specialization": "carbon",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Carbon Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Carbon Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Titanium Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Titanium Narwhal IV",
      "specialization": "titanium",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Titanium Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Titanium Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silver Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Silver Narwhal IV",
      "specialization": "silver",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Silver Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Silver Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Gold Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Gold Narwhal IV",
      "specialization": "gold",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Gold Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Gold Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Uranium Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Uranium Narwhal IV",
      "specialization": "uranium",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Uranium Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Uranium Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Tin Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Tin Narwhal IV",
      "specialization": "tin",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Tin Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Tin Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Nickel Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Nickel Narwhal IV",
      "specialization": "nickel",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Nickel Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Nickel Mining Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Steel Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Steel Narwhal IV",
      "specialization": "steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Carbon Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Veyran Steel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Titanium Steel Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Titanium Steel Narwhal IV",
      "specialization": "titanium_steel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Titanium Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Veyran Titanium Steel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Bronze Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Bronze Narwhal IV",
      "specialization": "bronze",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Copper Laser Head": 200,
        "Tin Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Veyran Bronze Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Cupronickel Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Cupronickel Narwhal IV",
      "specialization": "cupronickel",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Copper Laser Head": 200,
        "Nickel Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Veyran Cupronickel Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Invar Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Invar Narwhal IV",
      "specialization": "invar",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Iron Laser Head": 200,
        "Nickel Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Veyran Invar Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Silicarb Narwhal IV Blueprint",
      "model": "Narwhal IV",
      "craft": "Silicarb Narwhal IV",
      "specialization": "silicarb",
      "faction": "Veyra",
      "method": "Specialize",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {
        "Narwhal IV Blueprint": 1,
        "Silicon Laser Head": 200,
        "Carbon Laser Head": 200
      },
      "depth": 500,
      "fixedLaser": {
        "name": "T4 Veyran Silicarb Laser",
        "rate": 0.28125
      }
    },
    {
      "name": "Deployable Station Blueprint",
      "model": "Deployable Station",
      "craft": "Deployable Station",
      "specialization": null,
      "faction": "Directorate",
      "npcPrice": 450000,
      "method": "Copy",
      "fee": 150000,
      "seconds": 86400,
      "requirements": {}
    },
    {
      "name": "Deployable Refinery Blueprint",
      "model": "Deployable Refinery",
      "craft": "Deployable Refinery",
      "specialization": null,
      "faction": "Directorate",
      "npcPrice": 300000,
      "method": "Copy",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {}
    },
    {
      "name": "Deployable Veyra Alloy Refinery Blueprint",
      "model": "Deployable Veyra Alloy Refinery",
      "craft": "Deployable Veyra Alloy Refinery",
      "specialization": null,
      "faction": "Veyra",
      "npcPrice": 300000,
      "method": "Copy",
      "fee": 100000,
      "seconds": 86400,
      "requirements": {}
    },
    {
      "name": "Deployable Storage Unit Blueprint",
      "model": "Deployable Storage Unit",
      "craft": "Deployable Storage Unit",
      "specialization": null,
      "faction": "Directorate",
      "npcPrice": 150000,
      "method": "Copy",
      "fee": 50000,
      "seconds": 86400,
      "requirements": {}
    }
  ],
  "talent_groups": {
    "Flight": [
      "Piloting",
      "Drone Operator",
      "Wallet Capacity"
    ],
    "Fuel Efficiency": [
      "Engine Efficiency",
      "Mining Fuel Efficiency",
      "Drone Fuel Efficiency",
      "Shuttle Fuel Efficiency"
    ],
    "Mining": [
      "Iron Miner",
      "Copper Miner",
      "Silicon Miner",
      "Carbon Miner",
      "Tin Miner",
      "Titanium Miner",
      "Nickel Miner",
      "Silver Miner",
      "Gold Miner",
      "Uranium Miner",
      "Veyran Alloy Miner"
    ],
    "Production": [
      "Refiner",
      "Printer",
      "Fabricator",
      "Shipwright",
      "Blueprint Engineer",
      "Scrap Handler",
      "Industrialist"
    ],
    "Cargo & Storage": [
      "Cargo Management",
      "Drone Logistics",
      "Shuttle Packing",
      "Heavy Hauler",
      "Tetris Master"
    ],
    "Contracts": [
      "Contract Negotiator",
      "Contract Specialist"
    ],
    "Market": [
      "Marketeer",
      "Market Negotiator"
    ]
  }
};
