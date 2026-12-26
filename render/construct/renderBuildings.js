
import { game } from "../../game/game.js";

import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { buildingRegistry } from "../../registries/buildingRegistry.js";

import { createFramework } from "../buildFramework.js";


export function renderBuildingsFramework(){
    
    createFramework({
        frameworkName: "building",
        title: "~ Buildings ~",

        onRender: renderBuildingsSelect
    });
}


export function renderBuildingsSelect() {

    const settlement = settlementsRegistry[game.settlement.current];

    const selectContainer = document.getElementById("buildingSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Buildings vorhanden sind
    if (!settlement.buildings || settlement.buildings.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Gebäude vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const buildingID of settlement.buildings) {

        const building = buildingRegistry[buildingID];


        const buildingItem = document.createElement("button");
        buildingItem.className = "button";
        buildingItem.innerText = building.name;

        selectContainer.appendChild(buildingItem);
    }
}


// export function renderBuildings() {

//     const container = document.getElementById("mainMiddle");
//     container.replaceChildren();

//     const header = document.createElement("h2");
//     header.innerText ="Buildings";

//     const reminder = document.createElement("div");
//     reminder.innerText = "Gebäude die zukünftig für crafting genutzt werden wie z.b. schmelze/ trockenrahmen/ alchemiehütte etc."

//     container.appendChild(header);
//     container.appendChild(reminder);


// }
