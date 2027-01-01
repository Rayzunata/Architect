
import { game } from "../game/game.js";

export function renderFooter(){

    const footerDetails = [
        {
            label: "Current World",
            value: game.world.current,
        },
        {
            label: "Current Region",
            value: game.region.current,
        },
        {
            label: "Current Settlement",
            value: game.settlement.current,
        },
        {
            label: "Current District",
            value: game.district.current,
        }
    ];

    const mainFoot = document.getElementById("mainFooter");
    mainFoot.replaceChildren();

    for (const detail of footerDetails) {
        const container = document.createElement("div");
        container.className = "footerDetailContainer";
        
        const labelElement = document.createElement("div");
        labelElement.innerText = `${detail.label}:`;
        labelElement.className = "footerLabel";

        const textElement = document.createElement("span");
        textElement.innerText = detail.value;
        textElement.className = "footerText";

        container.appendChild(labelElement);
        container.appendChild(textElement);
        mainFoot.appendChild(container);
    }

}