
//     id: "",
//     name: "Unbekanntes Item",
//     description: "",
//     type: "misc",
//     category: "misc",
//     image: "img/missing_artwork.png",
//     value: 0,
//     weight: 0,
//     stackSize: 1,
//     rarity: "common",
//     tags: [
//     ],
//     modifiers: [
//         "default"
//     ],
//     properties: {
//     }

import { itemFactory } from "../factories/itemFactoryNEW.js";

export const woodRegistry = {

    
    oakLog : itemFactory.createWood({
        id : "oaklog",
        name : "Oak Log",
        value : 1,
    }),
    redwoodLog : itemFactory.createWood({
        id : "redwood",
        name : "Redwood Log",
        value : 2,
    }),
    

};
