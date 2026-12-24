//REGION BESCHREIBT NUR DIE UMWELT ALSO DAS "WIE IST ES DORT WELCHE LOCATIONS GIBT ES"

import { createDesertRegion } from "../factories/regionsFactoryNEW.js"
import { createMountainRegion } from "../factories/regionsFactoryNEW.js"
import { createRegion } from "../factories/regionsFactoryNEW.js"

export const regionsRegistry = {
    defaultRegion : createRegion({
        id: "defaultRegion", 
        settlements:["defaultCity2"],
    }),

    defaultMountain : createMountainRegion({
        id: "defaultMountain", 
        description:"Defaultmountainregion", 
        name:"Defaultmountain", 
        npcs:["npcDefaultNpc"],
    }),

    defaultDesert : createDesertRegion({
        id: "defaultDesert", 
        description:"Defaultdesertregion", 
        name: "Defaultdesert"
    }),

    mainRegion: createRegion ({
        id: "mainregion",
        name: "Hauptregion",
        unlockLevel: 1,
        description: "Die Hauptregion des Architekten - Hier entsteht die Welt",
        biome: "biomForest",
        climate: "climateCold",
        civilization: "frontier",
        modifiers: [
            "cold",
            "highAltitude"
        ],
        settlements: [
            "mainCity",
            "testCity",
        ],
        locations: [
            "locationMainforest",
        ],
    }),
    secRegion: createRegion({
        id: "secregion",
        name: "Secregion",
        unlockLevel: 1,
        description: "Die Secregion des Architekten - Hier vergleicht die Welt",
        biome: "biomForest",
        climate: "climateHot",
        civilization: "frontier",
        modifiers: [
            "cold",
            "highAltitude"
        ],
        settlements: [
            "mainCity",
            "testCity"
        ],
        locations: [
            "locationMainforest",
            
        ],
    }),

    regionRashar: createRegion({
        id: "regionRashar",
        name: "Rashar",
        img:"/img/missing_artwork.png",
        unlockLevel: 1,
        description: "Weite Lande Reiche Städte",
        biome: "biomPlains",
        climate: "climateCold",
        civilization: "frontier",
        //Array`s
        modifiers: [
            "cold",
            "highAltitude"
        ],
        settlements: [
            "settlementTigris",
            "defaultCity",
            "defaultCity2",
            "mainCity",

        ],
        locations: [
            "locationMainforest",
            "locationDefaultLocation",
            "locationSmith",
            "locationGeneralstore",
        ],
        npcs: [
            "npcMayor",
            "npcDefaultNpc",
            "npcGuard",
            "npcMerchant",
            "npcSmith",
            "npcHerbalist",
            "npcMiner",
            "npcFisher",
            "npcHunter",
        ],
    })

    
}