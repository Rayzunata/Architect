
import { game } from "../../game/game.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { districtsRegistry } from "../../registries/districtsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderDistrictFramework() {

    createFramework({
        frameworkName: "district",
        title: "~ Districts ~",

        onRender: renderDistrictSelect
    });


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