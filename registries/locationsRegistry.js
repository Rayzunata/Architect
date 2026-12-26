
import { createBuildingLocation, createLocation } from "../factories/locationsFactory.js"

export const locationsRegistry = {

    locationDefaultLocation : createLocation({
        activities:["mining"],
        resources: {
        mining: [
                "copperOre",
                "ironOre",
            ],
    }
}),
    locationMainforest :createLocation( {
        id: "locationMainforest",
        name: "MainForest",
        description: "Wald der Mainregion",
        activities:[
            "mining",
            "lumberjack",
            "herbalism",
        ],
        resources:{
            mining: [
                "copperOre",
                "ironOre",
            ],
            lumberjack: [
                "oakLog",
                "redwoodLog",
            ]
        },
    }),
    
    
}          

