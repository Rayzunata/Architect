import { game } from "../../game/game.js";

import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";

export function renderNpcFramework() {

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const npcContainer = document.createElement("div");
    npcContainer.className = "npcContainer";
    npcContainer.id = "npcContainer";

    const npcTopContainer = document.createElement("div");
    npcTopContainer.className = "npcTopContainer";
    npcTopContainer.id = "npcTopContainer";
    npcTopContainer.innerText = "~ NPCs ~"

    const npcSelectContainer = document.createElement("div");
    npcSelectContainer.className = "npcSelectContainer";
    npcSelectContainer.id = "npcSelectContainer";

    const npcDetailsContainer = document.createElement("div");
    npcDetailsContainer.className = "npcDetailsContainer";
    npcDetailsContainer.id = "npcDetailsContainer";

    npcContainer.appendChild(npcTopContainer);
    npcContainer.appendChild(npcSelectContainer);
    npcContainer.appendChild(npcDetailsContainer);

    mainContainer.appendChild(npcContainer);

    renderNpcSelect();
}


export function renderNpcSelect() {

    const settlement = settlementsRegistry[game.settlement.current];

    const selectContainer = document.getElementById("npcSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Settlements vorhanden sind
    if (!settlement.npcs || settlement.npcs.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine NPCs vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const npcID of settlement.npcs) {

        const npc = npcsRegistry[npcID];

        const npcItem = document.createElement("button");
        npcItem.className = "button";
        npcItem.innerText = npc.name;

        selectContainer.appendChild(npcItem);
    }
}