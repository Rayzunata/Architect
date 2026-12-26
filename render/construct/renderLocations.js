import { game } from "../../game/game.js";

import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { locationsRegistry } from "../../registries/locationsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";
import { activitiesRegistry } from "../../registries/activitiesRegistry.js";
// import { enemiesRegistry } from "../../registries/enemiesRegistry.js";
// import { questsRegistry } from "../../registries/questsRegistry.js";
import { modifiersRegistry } from "../../registries/modifiersRegistry.js";

import { createFramework } from "../buildFramework.js";

export function renderLocationsFramework() {

    createFramework({
        frameworkName: "location",
        title: "~ Locations ~",

        onRender: renderLocationSelect
    });
}


export function renderLocationSelect() {

    const region = regionsRegistry[game.region.current];

    const selectContainer = document.getElementById("locationSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Locations vorhanden sind
    if (!region.locations || region.locations.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Locations vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const [index,locationID] of region.locations.entries()) {
        
        const location = locationsRegistry[locationID];

        const locationItem = document.createElement("button");
        locationItem.className = index === 0 ? "locationSelectButton active" : "locationSelectButton";
        locationItem.innerText = location.name;

        locationItem.addEventListener("click", function() {


            selectContainer.querySelectorAll(".locationSelectButton").forEach(function(button) {
                button.className = "locationSelectButton";
            });

            this.className = "locationSelectButton active";

            renderLocationDetails(location);

            });

        selectContainer.appendChild(locationItem);

        if (index === 0) {
            renderLocationDetails(location);
        }
    }
}

//################# Anzeige der Settlementdetails ####################
function createDetailRow(label, value, className) {

    const container = document.createElement("div");
    container.className = className;

    const labelElement = document.createElement("p");
    labelElement.className = `${className}Label`;
    labelElement.textContent = label;

    const valueElement = document.createElement("p");
    valueElement.className = `${className}Text`;
    valueElement.textContent = value;

    container.appendChild(labelElement);
    container.appendChild(valueElement);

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

function renderLocationDetails(location) {

    const locationDetails = [
        {
            label: "Descr.: ",
            value: location.description,
            className: "locationDescription"

        },
        
    ];

    const locationDetailsContainer = document.getElementById("locationDetailsContainer");
    locationDetailsContainer.replaceChildren();

    //############ AUFBAU ##################

    const locationView = document.createElement("div");
    locationView.className = "locationView";

    const locationEdit = document.createElement("div");
    locationEdit.className = "locationEdit";

        //DEBUG
        const editText = document.createElement("div");
        editText.innerText = "locationEdit";
        locationEdit.appendChild(editText);

    locationDetailsContainer.appendChild(locationView);
    locationDetailsContainer.appendChild(locationEdit);
    //##############################

    locationDetails.forEach(function(detail) {
        locationView.appendChild(
            createDetailRow(
                detail.label,
                detail.value,
                detail.className
            )
        );
    });

    locationView.appendChild(createSeparationLine());

    locationView.appendChild(
            createArrayDetail(
                "NPCs:",
                location.npcs,
                "locationNpcs",
                npcsRegistry
            )
        );

    locationView.appendChild(createSeparationLine());

    locationView.appendChild(
            createArrayDetail(
                "Activities:",
                location.activities,
                "locationActivities",
                activitiesRegistry
            )
        );
    
    locationView.appendChild(createSeparationLine());

    // locationView.appendChild(
    //         createArrayDetail(
    //             "Enemies:",
    //             location.enemies,
    //             "locationEnemies",
    //             enemiesRegistry
    //         )
    //     );

    // locationView.appendChild(createSeparationLine());

    // locationView.appendChild(
    //         createArrayDetail(
    //             "Quests:",
    //             location.quests,
    //             "locationQuests",
    //             questsRegistry
    //         )
    //     );

    // locationView.appendChild(createSeparationLine());

    locationView.appendChild(
            createArrayDetail(
                "Modifiers:",
                location.modifiers,
                "locationModifiers",
                modifiersRegistry
            )
        );

    locationView.appendChild(createSeparationLine());

    //########### SCHALTFLAECHEN #########
    
        // const setLocationButton = document.createElement("button");
        // setLocationButton.className = "setLocationButton";
        // setLocationButton.innerText = "Set as current"
    
        // setLocationButton.addEventListener("click",function(){
    
        //     currentLocation.set(location);
    
        // });
    
        // locationView.appendChild(setLocationButton);
}