
import { game } from "../../game/game.js";
//Registries
import { worldsRegistry } from "../../registries/worldsRegistry.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { locationsRegistry } from "../../registries/locationsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";
import { biomeRegistry } from "../../registries/biomeRegistry.js";
import { climateRegistry } from "../../registries/climateRegistry.js";
import { modifiersRegistry } from "../../registries/modifiersRegistry.js";
import { civilizationRegistry } from "../../registries/civilizationRegistry.js";
//Systems
import { currentRegion } from "../../systems/currentRegion.js";
import { createFramework } from "../buildFramework.js";

export function renderRegionFramework() {

    createFramework({
        frameworkName: "region",
        title: "~ Regions ~",

        onRender: renderRegionSelect
    });
}

//################# Anzeige Auswahl der Regionen ####################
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
        regionItem.className = game.region.current === regionID ? "regionSelectButton active" : "regionSelectButton";

        regionItem.innerText = region.name;

        regionItem.addEventListener("click", function() {


            selectContainer.querySelectorAll(".regionSelectButton").forEach(function(button) {
                button.className = "regionSelectButton";
            });

            this.className = "regionSelectButton active";

            renderRegionDetails(region);

            //Bei klick auf eine Region wird sie als aktuelle gesetzt
            currentRegion.set(region);

            });

        selectContainer.appendChild(regionItem);

        if (index === 0) {
            renderRegionDetails(region);
        }
    }
}

//################# Anzeige der Regionendetails ####################
function createDetailRow(label, value, className) {

    // const container = document.createElement("div");
    // container.className = className;

    // const labelElement = document.createElement("p");
    // labelElement.className = `${className}Label`;
    // labelElement.textContent = label;

    // const valueElement = document.createElement("p");
    // valueElement.className = `${className}Text`;
    // valueElement.textContent = value;

    // container.appendChild(labelElement);
    // container.appendChild(valueElement);

    // return container;

    const container = document.createElement("div");
    container.className = className;

    const labelElement = document.createElement("p");
    labelElement.className = `${className}Label`;
    labelElement.textContent = label;

    const listElement = document.createElement("ul");
    listElement.className = `${className}List`;

    const listItem = document.createElement("li");
    listItem.textContent = value;

    listElement.appendChild(listItem);

    container.appendChild(labelElement);
    container.appendChild(listElement);
    container.appendChild(createSeparationLine());

    return container;
}

//################## Anzeige der Arraydetails ####################
function createArrayDetail(label, array, className,registry) {

    const container = document.createElement("div");
    container.className = className;

    const labelElement = document.createElement("p");
    labelElement.className = `${className}Label`;
    labelElement.textContent = label;

    const listElement = document.createElement("ul");
    listElement.className = `${className}List`;

    array.forEach(function(item) {

        const listItem = document.createElement("li");
        listItem.textContent = registry[item]?.name || item;

        listElement.appendChild(listItem);

        if(registry === npcsRegistry){

            //const titleItem = document.createElement("p");
            listItem.textContent +=  " ~ " + (registry[item]?.title || "No Title");
            listElement.appendChild(listItem);
        }

    });

    container.appendChild(labelElement);
    container.appendChild(listElement);

    return container;
}

//################## Anzeige der Trennlinie ####################
function createSeparationLine() {

    const lineSepparation = document.createElement("hr");
    lineSepparation.className = "lineSepparation";

    return lineSepparation;
}


//################## Anzeige der Region ####################
function renderRegionDetails (region){

    const regionDetails = [
        {
            label: "Description: ",
            value: region.description,
            className: "regionDescription"
        },
        {
            label: "Biome: ",
            value: biomeRegistry[region.biome].name,
            className: "regionBiome"
        },
        {
            label: "Climate: ",
            value: climateRegistry[region.climate].name,
            className: "regionClimate"
        },
        {
            label: "Civilization: ",
            value: civilizationRegistry[region.civilization].name,
            className: "regionCivilization"
        }
    ];

    const regionDetailsContainer = document.getElementById("regionDetailsContainer");
    regionDetailsContainer.replaceChildren();

    //############ AUFBAU ##################

    const regionView = document.createElement("div");
    regionView.className = "regionView";

    const regionEdit = document.createElement("div");
    regionEdit.className = "regionEdit";

        //DEBUG
        const editText = document.createElement("div");
        editText.innerText = "regionEdit";
        regionEdit.appendChild(editText);

    regionDetailsContainer.appendChild(regionView);
    regionDetailsContainer.appendChild(regionEdit);
    //##############################

    regionDetails.forEach(function(detail) {
        regionView.appendChild(
            createDetailRow(
                detail.label,
                detail.value,
                detail.className
            )
        );
    });

    regionView.appendChild(
        createArrayDetail(
            "Modifiers:",
            region.modifiers,
            "regionModifiers",
            modifiersRegistry
        )
    );

    regionView.appendChild(createSeparationLine());

    regionView.appendChild(
        createArrayDetail(
            "Settlements:",
             region.settlements, 
            "regionSettlements",
            settlementsRegistry
        )
    );

    regionView.appendChild(createSeparationLine());

    regionView.appendChild(
        createArrayDetail(
            "Locations:",
            region.locations,
            "regionLocations",
            locationsRegistry
        )
    );

    regionView.appendChild(createSeparationLine());

    regionView.appendChild(
        createArrayDetail(
            "NPCs:",
            region.npcs,
            "regionNpcs",
            npcsRegistry
        )
    );

    regionView.appendChild(createSeparationLine());
    

    //########### SCHALTFLAECHEN #########


}