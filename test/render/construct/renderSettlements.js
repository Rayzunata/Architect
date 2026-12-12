
import { game } from "../../game/game.js";
import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js"

export function renderSettlementFramework() {

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const settlementContainer = document.createElement("div");
    settlementContainer.className = "settlementContainer";
    settlementContainer.id = "settlementContainer";

    const settlementTopContainer = document.createElement("div");
    settlementTopContainer.className = "settlementTopContainer";
    settlementTopContainer.id = "settlementTopContainer";
    settlementTopContainer.innerText = "~ SETTLEMENTS ~"

    const settlementSelectContainer = document.createElement("div");
    settlementSelectContainer.className = "settlementSelectContainer";
    settlementSelectContainer.id = "settlementSelectContainer";

    const settlementDetailsContainer = document.createElement("div");
    settlementDetailsContainer.className = "settlementDetailsContainer";
    settlementDetailsContainer.id = "settlementDetailsContainer";

    settlementContainer.appendChild(settlementTopContainer);
    settlementContainer.appendChild(settlementSelectContainer);
    settlementContainer.appendChild(settlementDetailsContainer);

    mainContainer.appendChild(settlementContainer);

    renderSettlementSelect();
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