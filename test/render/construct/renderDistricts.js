
import { game } from "../../game/game.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { districtsRegistry } from "../../registries/districtsRegistry.js";

export function renderDistrictFramework() {

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const districtContainer = document.createElement("div");
    districtContainer.className = "districtContainer";
    districtContainer.id = "districtContainer";

    const districtTopContainer = document.createElement("div");
    districtTopContainer.className = "districtTopContainer";
    districtTopContainer.id = "districtTopContainer";
    districtTopContainer.innerText = "~ DISTRICTS ~"

    const districtSelectContainer = document.createElement("div");
    districtSelectContainer.className = "districtSelectContainer";
    districtSelectContainer.id = "districtSelectContainer";

    const districtDetailsContainer = document.createElement("div");
    districtDetailsContainer.className = "districtDetailsContainer";
    districtDetailsContainer.id = "districtDetailsContainer";

    districtContainer.appendChild(districtTopContainer);
    districtContainer.appendChild(districtSelectContainer);
    districtContainer.appendChild(districtDetailsContainer);

    mainContainer.appendChild(districtContainer);

    renderDistrictSelect();
}


export function renderDistrictSelect() {

    const settlement = settlementsRegistry[game.settlement.current];

    const selectContainer = document.getElementById("districtSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Distrikte vorhanden sind
    if (!settlement.districts || settlement.districts.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Distrikte vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const districtID of settlement.districts) {

        const district = districtsRegistry[districtID];

        const districtItem = document.createElement("button");
        districtItem.className = "button";
        districtItem.innerText = district.name;

        selectContainer.appendChild(districtItem);
    }
}