
import { game } from "../../game/game.js";

import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js";

export function renderSettlements(){

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const settlementContainer = document.createElement("div");

    const region = regionsRegistry[game.region.current];


    for(const ID in region.settlements){

        let settlementID = region.settlements[ID];
        const settlement = settlementsRegistry[settlementID];
        
        // head
        const head = document.createElement("h2");
        head.innerText = settlement.name;

        // stats

        // modifiers

        // npcs

        // quests

        mainContainer.appendChild(head)
        
    }


}