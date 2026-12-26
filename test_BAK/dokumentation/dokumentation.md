
# World Documentation

## Table of Contents


<!-- @import "[TOC]" {cmd="toc" depthFrom=1 depthTo=6 orderedList=false} -->

<!-- code_chunk_output -->

- [World Documentation](#world-documentation)
  - [Table of Contents](#table-of-contents)
- [1. World](#1-world)
  - [1.1 Overview](#11-overview)
  - [1.2 Data Structure](#12-data-structure)
  - [1.3 Properties](#13-properties)
  - [1.4 Relationships](#14-relationships)
- [1.1 Region](#11-region)
  - [1.1.1 Overview](#111-overview)
  - [1.1.2 Data Structure](#112-data-structure)
  - [1.1.3 Properties](#113-properties)
  - [1.1.4 Relationships](#114-relationships)
  - [1.1.5 Open Questions](#115-open-questions)
- [1.1.1 Settlements](#111-settlements)
  - [1.1.1.1 Overview](#1111-overview)
  - [1.1.1.2 Data Structure](#1112-data-structure)
  - [1.1.1.3 Properties](#1113-properties)
  - [1.1.1.4 Relationships](#1114-relationships)
- [1.1.1.1 Buildings](#1111-buildings)
  - [Overview](#overview)
    - [Functions](#functions)
    - [Relationships](#relationships)
    - [Open Questions](#open-questions)
  - [1.1.1.2 Districts](#1112-districts)
    - [Overview](#overview-1)
    - [Data Structure](#data-structure)
    - [Properties](#properties)
    - [Relationships](#relationships-1)
    - [Open Questions](#open-questions-1)
  - [1.1.1.3 NPCs](#1113-npcs)
    - [Overview](#overview-2)
    - [Data Structure](#data-structure-1)
    - [Properties](#properties-1)
    - [Functions](#functions-1)
    - [Relationships](#relationships-2)
    - [Open Questions](#open-questions-2)
- [1.1.2 Locations](#112-locations)
  - [1.1.2.1 Overview](#1121-overview)
  - [1.1.2.2 Relationships](#1122-relationships)
  - [1.1.2.1 Resources](#1121-resources)
    - [Overview](#overview-3)
    - [Subcategories](#subcategories)
    - [Open Questions](#open-questions-3)
  - [1.1.2.2 Enemies](#1122-enemies)
    - [Overview](#overview-4)
    - [Open Questions](#open-questions-4)
- [1.1.3 Regional NPCs](#113-regional-npcs)
  - [Overview](#overview-5)
    - [Functions](#functions-2)
    - [Open Questions](#open-questions-5)
- [2. General Open Questions](#2-general-open-questions)

<!-- /code_chunk_output -->


---

# 1. World

```mermaid
flowchart TD

    World["WORLD"]

    World --> Regions["REGIONS"]
    World --> Factions["FACTIONS"]
    World --> WorldEvents["GLOBAL EVENTS"]
    World --> WorldState["WORLD STATE"]

    Regions --> Region["REGION"]

    Region --> Settlements["SETTLEMENTS"]
    Region --> Locations["LOCATIONS"]
    Region --> RegionalNPCs["REGIONAL NPCs"]
    Region --> RegionModifiers["MODIFIERS"]
    Region --> RegionEvents["EVENT POOL"]
    Region --> RegionState["REGIONAL STATE"]

    Settlements --> Buildings["BUILDINGS"]
    Settlements --> Districts["DISTRICTS"]
    Settlements --> SettlementNPCs["NPCs"]
    Settlements --> SettlementQuests["QUESTS"]
    Settlements --> SettlementLocations["LOCATIONS"]

    Districts --> DistrictNPCs["NPCs"]
    Districts --> DistrictLocations["LOCATIONS"]
    Districts --> DistrictModifiers["MODIFIERS"]
    Districts --> DistrictEvents["EVENTS"]

    Locations --> Resources["RESOURCES"]
    Locations --> Enemies["ENEMIES"]

    Buildings --> Workbenches["WORKBENCHES"]
    Buildings --> Upgrades["UPGRADES"]

    SettlementNPCs --> Dialog["DIALOG"]
    SettlementNPCs --> Shops["SHOPS"]
    SettlementNPCs --> NPCQuests["QUESTS"]
    SettlementNPCs --> Relationships["RELATIONSHIPS"]
    SettlementNPCs --> Schedule["DAILY SCHEDULE"]

    RegionalNPCs --> RegionalShops["SHOPS"]
    RegionalNPCs --> RegionalQuests["QUESTS"]

    Factions -.-> SettlementNPCs
    Factions -.-> RegionalNPCs

    RegionModifiers -.-> Settlements
    RegionModifiers -.-> Locations
    DistrictModifiers -.-> Buildings

```

## 1.1 Overview

The World represents the overall game environment. It contains all regions, factions and global events.

## 1.2 Data Structure

```javascript
// Example object structure for architectsWorld. The values below are placeholders and should be replaced with actual data in your implementation.
const architectsWorld = {
    id: "<world_id>",
    name: "<world_name>",
    description: "<world_description>",

    regions: [
        "<region_id_1>", "<region_id_2>"
    ],
    factions: [
        "<faction_id_1>", "<faction_id_2>"
    ],
    events: [
        "<event_id_1>", "<event_id_2>"
    ],

    state: {
        year: 1312,
        season: "winter"
    }
};
```

## 1.3 Properties

| Property | Type | Description |
|---|---|---|
| id | String | Unique world identifier |
| name | String | Name of the world |
| description | String | General world description |
| regions | Array | References to all regions |
| factions | Array | References to all factions |
| events | Array | References to global events |
| state | Object | Current global world state |
| state.year | Number | Current in-game year |
| state.season | String | Current season |

## 1.4 Relationships

- Contains multiple Regions.
- Contains multiple Factions.
- Manages global Events.

---

# 1.1 Region

```mermaid
flowchart TD

    Region --> Settlements["SETTLEMENTS"]
    Region --> Locations["LOCATIONS"]
    Region --> RegionalNPCs["REGIONAL NPCs"]
    Region --> RegionModifiers["MODIFIERS"]
    Region --> RegionEvents["EVENT POOL"]
    Region --> RegionState["REGIONAL STATE"]

    Settlements --> Buildings["BUILDINGS"]
    Settlements --> Districts["DISTRICTS"]
    Settlements --> SettlementNPCs["NPCs"]
    Settlements --> SettlementQuests["QUESTS"]
    Settlements --> SettlementLocations["LOCATIONS"]

    Districts --> DistrictNPCs["NPCs"]
    Districts --> DistrictLocations["LOCATIONS"]
    Districts --> DistrictModifiers["MODIFIERS"]
    Districts --> DistrictEvents["EVENTS"]

    Locations --> Resources["RESOURCES"]
    Locations --> Enemies["ENEMIES"]

    Buildings --> Workbenches["WORKBENCHES"]
    Buildings --> Upgrades["UPGRADES"]

    SettlementNPCs --> Dialog["DIALOG"]
    SettlementNPCs --> Shops["SHOPS"]
    SettlementNPCs --> NPCQuests["QUESTS"]
    SettlementNPCs --> Relationships["RELATIONSHIPS"]
    SettlementNPCs --> Schedule["DAILY SCHEDULE"]

    RegionalNPCs --> RegionalShops["SHOPS"]
    RegionalNPCs --> RegionalQuests["QUESTS"]

    RegionModifiers -.-> Settlements
    RegionModifiers -.-> Locations
    DistrictModifiers -.-> Buildings

```

## 1.1.1 Overview

A Region represents a geographical area within the World. It contains Settlements, Locations, NPCs and Resources.

## 1.1.2 Data Structure

```javascript
const defaults = {
    // Identity
    id: "defaultRegion",
    name: "Defaultregion",
    img: "/img/missing_artwork.png",
    icon: "./img/icons/iconRegion.svg",
    description: "Der Ursprung aller Regionen",

    // Environment
    biome: "biomDefault",
    climate: "climateCold",
    terrain: "terrainDefault",

    // Progression
    unlockLevel: 1,
    explorationLevel: 0,

    // Economy
    wealth: null,
    resources: [],

    // Gameplay bonuses
    bonuses: {
        gathering: {
            efficiency: 1.0,
            yield: 1.0,
            speed: 1.0
        },
        crafting: {
            efficiency: 1.0,
            quality: 1.0,
            speed: 1.0
        },
        combat: {
            damage: 1.0,
            defense: 1.0,
            experience: 1.0
        }
    },

    // Combat
    dangerLevel: 0,
    enemies: [],

    // Civilization
    civilization: "default",
    settlements: ["defaultCity"],
    npcs: [],

    // World state
    stability: 100,
    corruption: 0,
    prosperity: 0,

    // Modifiers and events
    modifiers: [],
    eventPool: [],

    // Locations
    locations: ["locationDefaultLocation"]
};
```

## 1.1.3 Properties

| Property | Type | Description |
|---|---|---|
| id | String | Unique region identifier |
| name | String | Region name |
| img | String | Region artwork |
| icon | String | Region icon |
| description | String | Region description |
| biome | String | Biome reference |
| climate | String | Climate reference |
| terrain | String | Terrain reference |
| unlockLevel | Number | Required unlock level |
| explorationLevel | Number | Current exploration level |
| wealth | Number / Null | Regional wealth |
| resources | Array | Available resources |
| bonuses | Object | Gameplay bonuses |
| dangerLevel | Number | Regional danger level |
| enemies | Array | Available enemies |
| civilization | String | Civilization reference |
| settlements | Array | Settlement references |
| npcs | Array | Regional NPC references |
| stability | Number | Regional stability |
| corruption | Number | Regional corruption |
| prosperity | Number | Regional prosperity |
| modifiers | Array | Active modifiers |
| eventPool | Array | Possible regional events |
| locations | Array | Location references |

## 1.1.4 Relationships

- Belongs to the World.
- Contains multiple Settlements.
- Contains multiple Locations.
- References NPCs, Enemies and Resources.
- Can have multiple Modifiers and Events.

## 1.1.5 Open Questions

- [ ] Should gameplay bonuses be handled through Modifiers instead?
- [ ] Should stability, corruption and prosperity be part of the global Game State?
- [ ] How should regional wealth be calculated?

---

# 1.1.1 Settlements

```mermaid
flowchart TD

    Settlements --> Buildings["BUILDINGS"]
    Settlements --> Districts["DISTRICTS"]
    Settlements --> SettlementNPCs["NPCs"]
    Settlements --> SettlementQuests["QUESTS"]
    Settlements --> SettlementLocations["LOCATIONS"]

    Districts --> DistrictNPCs["NPCs"]
    Districts --> DistrictLocations["LOCATIONS"]
    Districts --> DistrictModifiers["MODIFIERS"]
    Districts --> DistrictEvents["EVENTS"]

    Buildings --> Workbenches["WORKBENCHES"]
    Buildings --> Upgrades["UPGRADES"]

    SettlementNPCs --> Dialog["DIALOG"]
    SettlementNPCs --> Shops["SHOPS"]
    SettlementNPCs --> NPCQuests["QUESTS"]
    SettlementNPCs --> Relationships["RELATIONSHIPS"]
    SettlementNPCs --> Schedule["DAILY SCHEDULE"]

    DistrictModifiers -.-> Buildings

```

## 1.1.1.1 Overview

Settlements are populated areas within a Region. They contain Buildings, Districts and NPCs and provide various interactions for the player.

## 1.1.1.2 Data Structure

```javascript
const defaultCity = {
    id: "defaultcity",
    name: "Defaultcity",
    description: "xyz",
    icon: "./img/icons/iconCity.svg",
    type: "metro",
    img: "/img/missing_artwork.png",
    wealth: 1,
    faction: "architekt",

    buildings: [
        "default"
    ],

    npcs: ["npcDefaultNpc"],
    modifiers: ["cold"],

    quests: [
        "testquest"
    ],

    districts: [
        "districtDefault"
    ],

    locations: [
        "locationMainforest"
    ]
};
```

## 1.1.1.3 Properties

| Property | Type | Description |
|---|---|---|
| id | String | Unique settlement identifier |
| name | String | Settlement name |
| description | String | Settlement description |
| icon | String | Settlement icon |
| type | String | Settlement type |
| img | String | Settlement artwork |
| wealth | Number | Settlement wealth |
| faction | String | Associated faction |
| buildings | Array | Building references |
| npcs | Array | NPC references |
| modifiers | Array | Active modifiers |
| quests | Array | Available quests |
| districts | Array | District references |
| locations | Array | Location references |

## 1.1.1.4 Relationships

- Belongs to a Region.
- Contains multiple Buildings.
- Contains multiple Districts.
- References NPCs and Quests.
- Can have multiple Modifiers.
- Contains or references Locations.

---

# 1.1.1.1 Buildings

## Overview

Buildings are structures within Settlements. They provide different functions and interactions for the player.

### Functions

**Workbenches**

- Provide access to specific Skills.
- Allow the player to perform crafting or other skill-related activities.

**Upgrades**

- Buildings can provide different Upgrade options.
- Further upgrade mechanics are still open.

### Relationships

- Belong to a Settlement.
- Can provide access to Skills.
- Can provide Upgrades.

### Open Questions

- [ ] How are different Building types defined?
- [ ] Can Buildings contain multiple Workbenches?
- [ ] How are Building Upgrades managed?

---

## 1.1.1.2 Districts

### Overview

Districts represent subdivisions within a Settlement. They can contain NPCs, Locations and individual Modifiers or Events.

### Data Structure

```javascript
const defaultDistrict = {
    id: "defaultDistrict",
    settlement: null,

    name: "Defaultdistrict",
    description: "Der erste aller Distrikte",

    image: null,
    icon: "img/icons/iconTrade.svg",

    modifiers: [],

    npcs: [
        "npcDefaultNpc"
    ],

    events: [],

    locations: [
        "locationDefaultLocation"
    ]
};
```

### Properties

| Property | Type | Description |
|---|---|---|
| id | String | Unique district identifier |
| settlement | String / Null | Associated settlement |
| name | String | District name |
| description | String | District description |
| image | String / Null | District artwork |
| icon | String | District icon |
| modifiers | Array | Active modifiers |
| npcs | Array | NPC references |
| events | Array | Associated events |
| locations | Array | Location references |

### Relationships

- Belongs to a Settlement.
- Contains or references NPCs.
- Contains or references Locations.
- Can have multiple Modifiers and Events.

### Open Questions

- [ ] Should the settlement reference be mandatory?
- [ ] What distinguishes different District types?
- [ ] Can Districts have individual economic or gameplay properties?

---

## 1.1.1.3 NPCs

### Overview

NPCs are non-player characters that populate the World and provide interactions, services, quests and information.

### Data Structure

```javascript
const defaultNpcConfig = {
    id: "npc_default",

    // Identity
    name: "Default NPC",
    title: "Weltbewohner",
    icon: "img/icons/iconNpc.svg",
    image: "img/defaultNPC.png",
    description: "",
    age: null,
    profession: "none",
    location: "unknown",

    // Personality
    personality: [],
    traits: {
        friendliness: 50,
        patience: 50,
        greed: 0,
        courage: 50
    },

    likes: [],
    dislikes: [],

    // Dialog
    dialog: {
        greeting: [],
        default: [],
        farewell: []
    },

    // Faction
    faction: "",

    // Shop
    shopInventory: "",

    // Quests
    quests: [],

    // Relationship
    relationship: {
        value: 0,
        min: -100,
        max: 100
    },

    // Daily schedule
    schedule: {
        morning: "unknown",
        afternoon: "unknown",
        evening: "unknown",
        night: "unknown"
    },

    // Unlock conditions
    unlock: {
        unlocked: true,
        condition: null
    }
};
```

### Properties

| Property | Type | Description |
|---|---|---|
| id | String | Unique NPC identifier |
| name | String | NPC name |
| title | String | NPC title |
| icon | String | NPC icon |
| image | String | NPC artwork |
| description | String | NPC description |
| age | Number / Null | NPC age |
| profession | String | NPC profession |
| location | String | Current location |
| personality | Array | Personality characteristics |
| traits | Object | Personality values |
| likes | Array | Preferred things |
| dislikes | Array | Disliked things |
| dialog | Object | Dialog categories |
| faction | String | Associated faction |
| shopInventory | String | Shop inventory reference |
| quests | Array | Associated quests |
| relationship | Object | Player relationship values |
| schedule | Object | Daily NPC schedule |
| unlock | Object | Unlock state and conditions |

### Functions

**Shops**

- NPCs can provide access to Shops.
- Shop inventory is referenced through `shopInventory`.

**Quests**

- NPCs can offer Quests.
- Quests are referenced through `quests`.

**Dialog**

- NPCs have different Dialog categories.
- Dialog can be influenced by Personality and Relationship.

### Relationships

- Can belong to a Settlement or Region.
- Can be associated with a Faction.
- Can provide access to Shops.
- Can offer Quests.
- Can have individual Relationships with the Player.

### Open Questions

- [ ] Should shopinventory reference a separate Shop object?
- [ ] Should NPC location be dynamically updated through the Schedule?
- [ ] How should Dialog options depend on Relationships?
- [ ] Can NPCs belong to specific Districts?

---

# 1.1.2 Locations

## 1.1.2.1 Overview

Locations represent individual places within a Region. They can contain Resources, Enemies and other points of interest.

## 1.1.2.2 Relationships

- Belong to a Region.
- Can be associated with a Settlement or District.
- Can contain Resources.
- Can contain Enemies.

---

## 1.1.2.1 Resources

### Overview

Resources are objects or materials available at specific Locations. They can be collected through Gathering and potentially used for crafting or other gameplay systems.

### Subcategories

**Gathering Resources**

- Resources used for Gathering.

**Resource Upgrades**

- Upgrades for Resources.

### Open Questions

- [ ] Which resource types exist?
- [ ] How are resource spawn locations defined?
- [ ] How do Resource Upgrades work?
- [ ] Can Resources regenerate over time?

---

## 1.1.2.2 Enemies

### Overview

Enemies are hostile entities that can appear within Locations and provide combat encounters.

### Open Questions

- [ ] How are enemy types defined?
- [ ] How are Enemies assigned to Locations?
- [ ] Are enemy spawns fixed or dynamic?
- [ ] How does regional danger affect enemy encounters?

---

# 1.1.3 Regional NPCs

## Overview

Regional NPCs are characters that exist outside of Settlements or are directly associated with individual Locations.

### Functions

**Shops**

- Provide access to Shops.

**Quests**

- Can offer Quests.

### Open Questions

- [ ] How are Regional NPCs distinguished from Settlement NPCs?
- [ ] Can Regional NPCs move between Locations?
- [ ] Should Regional NPCs use the same NPC configuration as Settlement NPCs?

---

# 2. General Open Questions

This section collects architectural decisions that affect multiple World systems.

- [ ] Standardize naming conventions for IDs and references.
- [ ] Define how Modifiers are assigned and calculated.
- [ ] Define the relationship between World State, Regional State and Game State.
- [ ] Establish a consistent approach for NPC references.
- [ ] Define whether Locations can belong to multiple parent entities.
- [ ] Define how Events are distributed across the World.
