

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

    // Progression ??
    unlockLevel: 1, 
    explorationLevel: 0,

    // Economy
    wealth: null,
    resources: [],

    // Gameplay bonuses -> besser in modifiers übernehmen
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

    // World state -> besser in game übernehmen
    stability: 100,
    corruption: 0,
    prosperity: 0,

    // Modifiers and events
    modifiers: [],
    eventPool: [],

    // Locations
    locations: ["locationDefaultLocation"]
};

export function createRegion(data = {}) {
    return {
        ...defaults,
        ...data,

        bonuses: {
            gathering: {
                ...defaults.bonuses.gathering,
                ...data.bonuses?.gathering
            },
            crafting: {
                ...defaults.bonuses.crafting,
                ...data.bonuses?.crafting
            },
            combat: {
                ...defaults.bonuses.combat,
                ...data.bonuses?.combat
            }
        },

        modifiers: [...(data.modifiers ?? [])],
        resources: [...(data.resources ?? [])],
        enemies: [...(data.enemies ?? [])],
        settlements: [...(data.settlements ?? defaults.settlements)],
        locations: [...(data.locations ?? defaults.locations)],
        npcs: [...(data.npcs ?? [])],
        eventPool: [...(data.eventPool ?? [])]
    };
}

export function createMountainRegion(data = {}) {
    return createRegion({
        id: "defaultMountain",
        biome: "biomMountain",
        climate: "climateCold",
        ...data
    });
}

export function createDesertRegion(data = {}) {
    return createRegion({
        id: "defaultDesert",
        biome: "biomDesert",
        climate: "climateHot",
        wealth: "low",
        ...data
    });
}

