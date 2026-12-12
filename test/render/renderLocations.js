import { game } from "../game/game.js";

import { regionsRegistry } from "../registries/regionsRegistry.js";
import { locationsRegistry } from "../registries/locationsRegistry.js";

import { createElementNEW } from "../systems/helper/createElementNEW.js"

export function renderLocations(){

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const locationContainer = createElementNEW("div","locationContainer","locationContainer","");

    const region = regionsRegistry[game.region.current];


    for(const ID in region.locations){

        let locationID = region.locations[ID];
        const location = locationsRegistry[locationID];

        const locationCard = createElementNEW("div","locationCard","locationCard","");
        
        const head = createElementNEW("h2","","",location.name);
        

        locationCard.appendChild(head);

        locationContainer.appendChild(locationCard);
        
    };

    mainContainer.appendChild(locationContainer);


}