const defaultCity = {
    id: "defaultcity",
    name: "Defaultcity",
    description: "Die Stadt des Architekten, um die Welt zu testen",
    icon: "./img/icons/iconCity.svg",
    type: "metro",
    img: "TESTIMG.png",
    wealth: 1,
    faction: "architekt",
    npcs: ["npcDefaultNpc"],
    modifiers: ["cold"],
    quests: [
        "testquest",
    ],
    districts: [
        "districtDefault",
    ],
    buildings: [
        "buildingSmith"
    ],
    locations: [
        "locationMainforest"
    ],
};

export function createSettlement(data = {}) {
    return {
        ...defaultCity,
        ...data,

        // Arrays
        buildings: data.buildings ?? defaultCity.buildings,
        npcs: data.npcs ?? defaultCity.npcs,
        modifiers: data.modifiers ?? defaultCity.modifiers,
        quests: data.quests ?? defaultCity.quests,
        districts: data.districts ?? defaultCity.districts,
        locations: data.locations ?? defaultCity.locations
    };
}