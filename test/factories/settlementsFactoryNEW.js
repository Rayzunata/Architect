const defaultCity = {
    id: "defaultcity",
    name: "Defaultcity",
    description: "Die Stadt des Architekten, um die Welt zu testen",
    icon: "./img/icons/iconCity.svg",
    type: "metro",
    img: "TESTIMG.png",
    wealth: 1,
    faction: "architekt",
    buildings: [
        "default",
    ],
    npcs: ["npcDefaultNpc"],
    modifiers: ["cold"],
    quests: [
        "testquest",
    ],
};

export function createSettlement(data = {}) {
    return {
        ...defaultCity,
        ...data
    };
}