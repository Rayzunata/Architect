import { game } from "../../game/game.js";

import { createElementNEW } from "../../systems/helper/createElementNEW.js"

export function renderInventory(){
    

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const inventoryContainer = createElementNEW("div","inventoryContainer","inventoryContainer","");

        
        const head = createElementNEW("h2","","","Inventory");
        

        inventoryContainer.appendChild(head);
        

    mainContainer.appendChild(inventoryContainer);


}