
import { game } from "../../game/game.js";
import { worldsRegistry } from "../../registries/worldsRegistry.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";

export function renderRegionFramework() {

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const regionContainer = document.createElement("div");
    regionContainer.className = "regionContainer";
    regionContainer.id = "regionContainer";

    const regionTopContainer = document.createElement("div");
    regionTopContainer.className = "regionTopContainer";
    regionTopContainer.id = "regionTopContainer";
    regionTopContainer.innerText = "~ REGIONS ~"

    const regionSelectContainer = document.createElement("div");
    regionSelectContainer.className = "regionSelectContainer";
    regionSelectContainer.id = "regionSelectContainer";

    const regionDetailsContainer = document.createElement("div");
    regionDetailsContainer.className = "regionDetailsContainer";
    regionDetailsContainer.id = "regionDetailsContainer";

    regionContainer.appendChild(regionTopContainer);
    regionContainer.appendChild(regionSelectContainer);
    regionContainer.appendChild(regionDetailsContainer);

    mainContainer.appendChild(regionContainer);

    renderRegionSelect();
}


export function renderRegionSelect() {

    const world = worldsRegistry[game.world.current];

    const selectContainer = document.getElementById("regionSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Regionen vorhanden sind
    if (!world.regions || world.regions.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Regionen vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const regionID of world.regions) {

        const region = regionsRegistry[regionID];

        const regionItem = document.createElement("button");
        regionItem.className = "button";
        regionItem.innerText = region.name;

        selectContainer.appendChild(regionItem);
    }
}


//++++++++++++++++++++++++++++++++++++++ALT++++++++++++++++++++++++++++++++++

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