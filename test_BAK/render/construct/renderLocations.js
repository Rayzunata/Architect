import { game } from "../../game/game.js";

import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { locationsRegistry } from "../../registries/locationsRegistry.js";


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

    for (const locationID of region.locations) {

        const location = locationsRegistry[locationID];

        const locationItem = document.createElement("button");
        locationItem.className = "button";
        locationItem.innerText = location.name;

        selectContainer.appendChild(locationItem);
    }
}