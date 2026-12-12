
import { game } from "../../game/game.js";
import { worldsRegistry } from "../../registries/worldsRegistry.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";


export function renderRegionSelect (){
    
}



export function renderRegionsOverview (){

    const world = worldsRegistry[game.world.current];

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const regionDiv = document.createElement("div");
    regionDiv.className = "regionDiv";
    regionDiv.id = "regionDiv";

    for(const count in world.regions){

        const regionID = world.regions[count];

        const region = regionsRegistry[regionID];


            const regionCard = document.createElement("div");
            regionCard.className = "regionCard";
            regionCard.id = "regionCard";
            
            const regionHeader = document.createElement("h2");
            regionHeader.innerText = region.name;
            regionHeader.className = "regionHeader";
            regionHeader.id = "regionHeader";

            const regionDesc = document.createElement("p");
            regionDesc.innerText = "~ " + region.description + " ~";

            const travelBtn = document.createElement("button");
            travelBtn.innerText = "Travel";
            travelBtn.addEventListener("click", function () {
                
                //Funktion setCurrentRegion (noch nicht geschrieben)
                                        
            });

        
        regionCard.appendChild(regionHeader);
        regionCard.appendChild(regionDesc);
        regionCard.appendChild(travelBtn);

        regionDiv.appendChild(regionCard);
        
    }

    mainContainer.appendChild(regionDiv);
    
}