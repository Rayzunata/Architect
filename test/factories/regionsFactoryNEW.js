// =========================
// TODO - START
// =========================

// =========================
// TODO - END
// =========================



const defaults = {
    id: "regionDefault",
    name: "Defaultregion",
    img: "/img/missing_artwork.png",
    icon: "./img/icons/iconRegion.svg",
    unlockLevel: 1,
    description: "Der Ursprung aller Regionen",
    biome: "biomDefault",
    climate: "climateCold",
    civilization: "default",
    wealth: null,
    modifiers: [],
    settlements: ["defaultCity"],
    locations: ["locationDefaultLocation"],
    npcs: [],
};

export function createRegion(data = {}) {
    return {
        ...defaults,
        ...data,
        modifiers: [
            ...defaults.modifiers,
            ...(data.modifiers ?? [])
        ],
        npcs: [
            ...defaults.npcs,
            ...(data.npcs ?? [])
        ]
    };
}

export function createMountainRegion(data = {}) {
    return createRegion({
        id: "regionDefaultMountain",
        biome: "biomMountain",
        climate: "climateCold",
        ...data
    });
}

export function createDesertRegion(data = {}) {
    return createRegion({
        id: "regionDefaultDesert",
        biome: "biomDesert",
        climate: "climateHot",
        wealth: "low",
        ...data
    });
}


