
import { game } from "../../game/game.js";
import { worldsRegistry } from "../../registries/worldsRegistry.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { biomeRegistry } from "../../registries/biomeRegistry.js";
import { climateRegistry } from "../../registries/climateRegistry.js";
import { civilizationRegistry } from "../../registries/civilizationRegistry.js"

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


    // IMAGE
    // const regionImg = document.createElement("img");
    // regionImg.className = "regionImg";
    // regionImg.innerText = region.img;
    // regionImg.src = region.img;


    const regionDescription = document.createElement("div");
    regionDescription.className = "regionDescription";

        const regionDescriptionLable = document.createElement("p");
        regionDescriptionLable.className = "regionDescriptionLable";
        regionDescriptionLable.innerText = "Descr.: ";

        const regionDescriptionText = document.createElement("p");
        regionDescriptionText.className = "regionDescriptionText";
        regionDescriptionText.innerText = region.description;

        regionDescription.appendChild(regionDescriptionLable);
        regionDescription.appendChild(regionDescriptionText);
        regionView.appendChild(regionDescription);


    const regionBiome = document.createElement("div");
    regionBiome.className = "regionBiome";
    
        const regionBiomeLable = document.createElement("p");
        regionBiomeLable.className = "regionBiomeLable";
        regionBiomeLable.innerText = "Biome: ";

        const regionBiomeText = document.createElement("p");
        regionBiomeText.className = "regionBiomeText";
        regionBiomeText.innerText = biomeRegistry[region.biome].name;

        regionBiome.appendChild(regionBiomeLable);
        regionBiome.appendChild(regionBiomeText);
        regionView.appendChild(regionBiome);

    const regionClimate = document.createElement("div");
    regionClimate.className = "regionClimate";

        const regionClimateLable = document.createElement("p");
        regionClimateLable.className = "regionClimateLable";
        regionClimateLable.innerText = "Klima: ";

        const regionClimateText = document.createElement("p");
        regionClimateText.className = "regionClimateText";
        regionClimateText.innerText = climateRegistry[region.climate].name;

        regionClimate.appendChild(regionClimateLable);
        regionClimate.appendChild(regionClimateText);
        regionView.appendChild(regionClimate);
    

    const regionCivilization = document.createElement("div");
    regionCivilization.className = "regionCivilization";

        const regionCivilizationLable = document.createElement("p");
        regionCivilizationLable.className = "regionCivilizationLable";
        regionCivilizationLable.innerText = "Civ: ";

        const regionCivilizationText = document.createElement("p");
        regionCivilizationText.className = "regionCivilizationText";
        regionCivilizationText.innerText = civilizationRegistry[region.civilization].name;

        regionCivilization.appendChild(regionCivilizationLable);
        regionCivilization.appendChild(regionCivilizationText);
        regionView.appendChild(regionCivilization);

    const lineSepparation = document.createElement("hr");
    lineSepparation.className = "lineSepparation";
    regionView.appendChild(lineSepparation);



    //########### SCHALTFLAECHEN #########

    const setRegionButton = document.createElement("button");
    setRegionButton.className = "setRegionButton";
    setRegionButton.innerText = "Set as current"

    setRegionButton.addEventListener("click",function(){

        currentRegion.set(region);

    });

    regionView.appendChild(setRegionButton);

    
    
}