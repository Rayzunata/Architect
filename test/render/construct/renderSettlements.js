
import { game } from "../../game/game.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js"

import { createFramework } from "../buildFramework.js";

export function renderSettlementFramework() {

    createFramework({
        frameworkName: "settlement",
        title: "~ Settlements ~",

        onRender: renderSettlementSelect
    });
}


export function renderSettlementSelect() {

    const region = regionsRegistry[game.region.current];

    const selectContainer = document.getElementById("settlementSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Settlements vorhanden sind
    if (!region.settlements || region.settlements.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Settlements vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const settlementID of region.settlements) {

        const settlement = settlementsRegistry[settlementID];

        const settlementItem = document.createElement("button");
        settlementItem.className = "button";
        settlementItem.innerText = settlement.name;

        selectContainer.appendChild(settlementItem);
    }
}