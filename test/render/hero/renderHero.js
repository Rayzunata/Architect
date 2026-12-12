import { game } from "../../game/game.js";

import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";

export function renderHeroFramework() {

    const mainContainer = document.getElementById("mainMiddle");
    mainContainer.replaceChildren();

    const heroContainer = document.createElement("div");
    heroContainer.className = "heroContainer";
    heroContainer.id = "heroContainer";

    const heroTopContainer = document.createElement("div");
    heroTopContainer.className = "heroTopContainer";
    heroTopContainer.id = "heroTopContainer";
    heroTopContainer.innerText = "~ HERO ~"

    const heroSelectContainer = document.createElement("div");
    heroSelectContainer.className = "heroSelectContainer";
    heroSelectContainer.id = "heroSelectContainer";

    const heroDetailsContainer = document.createElement("div");
    heroDetailsContainer.className = "heroDetailsContainer";
    heroDetailsContainer.id = "heroDetailsContainer";

    heroContainer.appendChild(heroTopContainer);
    heroContainer.appendChild(heroSelectContainer);
    heroContainer.appendChild(heroDetailsContainer);

    mainContainer.appendChild(heroContainer);

    renderHeroSelect();
}


export function renderHeroSelect() {

    const categories = [
        {
            name: "Stats",

        },
        {
            name: "Inventory",

        },

    ]


    const selectContainer = document.getElementById("heroSelectContainer");

    selectContainer.replaceChildren();


    selectContainer.replaceChildren();

    categories.forEach(function(item){

        const button = document.createElement("button");
        button.innerText = item.name;
        button.className = "button";

        selectContainer.appendChild(button);

    });


}