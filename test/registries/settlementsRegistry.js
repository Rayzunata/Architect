
import { createSettlement } from "../factories/settlementsFactoryNEW.js"

export const settlementsRegistry = {
    defaultCity2:createSettlement({name:"def2"}),
    defaultCity: createSettlement({
        id: "defaultcity",
        name: "Defaultcity",
        description: "Die stadt des Architekten um die Welt zu testen",
        type: "",
        population: 1,
        img:"TESTIMG.png",
        wealth: 1,
        faction: "architekt",
        sicherheit: 100,
        npcs:[
            "npcDefaultNpc",
        ],
        modifiers:[

        ],
        districts: [
            "districtTradedist",
            "districtDefault",
            
        ],
        locations:[
            "locationMainforest"
        ]
    },),
    mainCity: createSettlement({
        id: "mainCity",
        name: "Maincity",
        description: "Die stadt des Architekten - MainCity",
        type: "",
        population: 1,
        img:"TESTIMG.png",
        wealth: 1,
        faction: "architekt",
        sicherheit: 100,
        npcs:[

        ],
        modifiers:[

        ],
        districts: [
            "districtTradedist"
        ],
        locations:[
            "locationMainforest"

        ]
    },),
    testCity: createSettlement({
        id: "testCity",
        name: "Testcity",
        description: "Die stadt des Architekten - MainCity",
        type: "",
        population: 1,
        img:"TESTIMG.png",
        wealth: 1,
        faction: "architekt",
        sicherheit: 100,
        npcs:[

        ],
        modifiers:[

        ],
        districts: [
            "districtTradedist"
        ],
        locations:[
            "locationMainforest"
        ]
    },),

    settlementTigris: createSettlement({
        id: "settlementTigris",
        name: "Tigris ~ Hauptstadt",
        description: "Was es hier nicht gibt gibt es nirgendwo",
        type: "capital",
        population: 1000000,
        img: "TESTIMG.png",
        wealth: "rich",
        faction: "architekt",
        sicherheit: 100,
        npcs: ["npcMayor", "npcGuard","npcSmith"],
        modifiers: ["cold"],
        districts: [
            "districtTigrisAdministration",
            "districtTigrisTrade",
            "districtTigrisHousingHighclass",
            "districtTigrisHousingMidclass",
            "districtTigrisHousingPoorclass",
         ],
         buildings:[
            "forge",
            "sawmill",
        ],
        locations: [
                
        ],
        quests: [

        ],
    },),    
}

