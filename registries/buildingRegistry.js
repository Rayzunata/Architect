
import { buildingFactory } from "../factories/buildingFactory.js";

export const buildingRegistry = {

    buildingForge: buildingFactory({
        id: "forge",
        name: "Forge",
        description: "A place to forge weapons and tools.",
        activities: [
            "smithing",
        ],
        npcs: ["npcSmith"],
        img : "/img/missing_artwork.png",

    }),
    buildingSawmill: buildingFactory({
        id: "sawmill",
        name: "Sawmill",
        description: "A place to process timber.",
        activities: [
            "woodworking",
        ],
        npcs: ["npcCarpenter"],
        img : "/img/missing_artwork.png",

    }),

    buildingSmith: buildingFactory({
            id: "buildingSmith",
            //type: ????
            name: "Schmiede",
            description: "Schmiedebedarf und Werkstatt",
            activities: [
                "smithing",
            ],
            npcs: ["npcDefaultNpc"],
            img : "/img/missing_artwork.png",

        }),

    buildingGeneralstore: buildingFactory({
        id: "buildingGeneralstore",
        //type: null, <- kommt durch funktionsdefault
        name: "Gemischtwaren",
        description: "Verschiedene Waren zu verkaufen",
        activities: [

        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png",
    }),
    buildingHouse: buildingFactory({
        id: "buildingHouse",
        name: "Haus",
        description: "Wohnhaus",
        activities: [
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png",
    }),
    buildingQuarry: buildingFactory({
        id: "buildingQuarry",
        name: "Steinbruch",
        description: "Steinbruch",
        activities: [
            "mining",
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png",
    }),       
    buildingMine: buildingFactory({
        id: "buildingMine",
        name: "Kupfermine",
        description: "Kupfermine",
        activities: [
            "mining",
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png",
    }),        
    buildingLoggingCamp: buildingFactory({
        id: "buildingLoggingCamp",
        name: "Normal",
        description: "Normaler Holzfällerlager",
        activities: [
            "woodworking",
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png",
    }),     
    buildingFishPond: buildingFactory({
        id: "buildingFishPond",
        name: "testFishPond",
        description: "Testfischteich",
        activities: [
            "fishing",
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png",
    }),
    buildingFoundry: buildingFactory({
        id: "buildingFoundry",
        name: "Kupferschmelze",
        description: "Kupferschmelze",
        activities: [
            "smelting",
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png"
    }),       
    buildingLaboratory: buildingFactory({
        id: "buildingLaboratory",
        name: "Labor",
        description: "Labor",
        activities: [
            "research",
        ],
        npcs: ["npcDefaultNpc"],
        img : "/img/missing_artwork.png"
    }),

}

