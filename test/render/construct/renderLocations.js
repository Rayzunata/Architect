import { game } from "../../game/game.js";

import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { locationsRegistry } from "../../registries/locationsRegistry.js";


export function renderLocationsFramework() {

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const locationContainer = document.createElement("div");
    locationContainer.className = "locationContainer";
    locationContainer.id = "locationContainer";

    const locationTopContainer = document.createElement("div");
    locationTopContainer.className = "locationTopContainer";
    locationTopContainer.id = "locationTopContainer";
    locationTopContainer.innerText = "~ LOCATIONS ~"

    const locationSelectContainer = document.createElement("div");
    locationSelectContainer.className = "locationSelectContainer";
    locationSelectContainer.id = "locationSelectContainer";

    const locationDetailsContainer = document.createElement("div");
    locationDetailsContainer.className = "locationDetailsContainer";
    locationDetailsContainer.id = "locationDetailsContainer";

    locationContainer.appendChild(locationTopContainer);
    locationContainer.appendChild(locationSelectContainer);
    locationContainer.appendChild(locationDetailsContainer);

    mainContainer.appendChild(locationContainer);

    renderLocationSelect();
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