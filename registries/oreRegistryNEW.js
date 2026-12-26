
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

export const oreRegistry = {

    
    copperOre : itemFactory.createOre({
        id : "kupfererz",
        name : "Kupfererz",
        value : 1,
    }),
    ironOre : itemFactory.createOre({
        id : "eisenerz",
        name : "Eisenerz",
        value : 2,
    }),
    coalOre : itemFactory.createOre({
        id : "kohleerz",
        name : "Kohleerz",
        value : 2,
    }),

};
