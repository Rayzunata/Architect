import { game } from "../../game/game.js";

import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";

export function renderNpcs(){

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const npcContainer = document.createElement("div");

    const region = regionsRegistry[game.region.current];


    for(const ID in region.npcs){

        let npcID = region.npcs[ID];
        const npc = npcsRegistry[npcID];
        
        const head = document.createElement("h2");
        head.innerText = npc.name;

        const descr = document.createElement("p");
        descr.innerText = npc.description;

        npcContainer.appendChild(head);
        npcContainer.appendChild(descr);
        
    }

    mainContainer.appendChild(npcContainer);
}