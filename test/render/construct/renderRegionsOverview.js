
import { game } from "../../game/game.js";
import { worldsRegistry } from "../../registries/worldsRegistry.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";

import { currentRegion } from "../../systems/currentRegion.js";

import { createFramework } from "../buildFramework.js";

export function renderRegionFramework() {

    createFramework({
        frameworkName: "region",
        title: "~ Regions ~",

        onRender: renderRegionSelect
    });
}


function renderRegionSelect() {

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

    for (const [index,regionID] of world.regions.entries()) {

        const region = regionsRegistry[regionID];

        const regionItem = document.createElement("button");
        regionItem.className = index === 0 ? "regionSelectButton active" : "regionSelectButton";
        //regionItem.className = "regionSelectButton";
        regionItem.innerText = region.name;

        regionItem.addEventListener("click", function() {


            selectContainer.querySelectorAll(".regionSelectButton").forEach(function(button) {
                button.className = "regionSelectButton";
            });

            this.className = "regionSelectButton active";

            renderRegionDetails(region);

            });

        selectContainer.appendChild(regionItem);

        if (index === 0) {
            renderRegionDetails(region);
        }
    }
}



function renderRegionDetails (region){

    const regionDetailsContainer = document.getElementById("regionDetailsContainer");
    regionDetailsContainer.replaceChildren();

    //############ AUFBAU ##################

    const regionView = document.createElement("div");
    regionView.className = "regionView";

        //DEBUG
        const viewText = document.createElement("div");
        viewText.innerText = "regionView";
        regionView.appendChild(viewText);


    const regionEdit = document.createElement("div");
    regionEdit.className = "regionEdit";

        //DEBUG
        const editText = document.createElement("div");
        editText.innerText = "regionEdit";
        regionEdit.appendChild(editText);

    regionDetailsContainer.appendChild(regionView);
    regionDetailsContainer.appendChild(regionEdit);
    //##############################


    const regionImg = document.createElement("img");
    regionImg.className = "regionImg";
    regionImg.innerText = region.img; //testweise
    regionImg.src = region.img;

    const regionDescription = document.createElement("div");
    regionDescription.className = "regionDescription";
    regionDescription.innerText = region.description;

    const regionId = document.createElement("div");
    regionId.className = "regionId";
    regionId.innerText = region.id;

    const regionBiome = document.createElement("div");
    regionBiome.className = "regionBiome";
    regionBiome.innerText = region.biome;

    const regionClimate = document.createElement("div");
    regionClimate.className = "regionClimate";
    regionClimate.innerText = region.climate;

    const regionCivilization = document.createElement("div");
    regionCivilization.className = "regionCivilization";
    regionCivilization.innerText = region.civilization;



    //########### SCHALTFLAECHEN #########

    const setRegionButton = document.createElement("button");
    setRegionButton.className = "setRegionButton";
    setRegionButton.innerText = "Set as current"

    setRegionButton.addEventListener("click",function(){

        currentRegion.set(region);

    });

    regionView.appendChild(setRegionButton);

    
    
}