
import { game } from "../game/game.js";

export function renderHead(){

    const headDetails = [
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

    const mainHead = document.getElementById("mainHead");
    mainHead.replaceChildren();

    const container = document.createElement("div");
    container.className = "headDetailContainer";
    container.innerText = "Architect";
    mainHead.appendChild(container);


    // for (const detail of headDetails) {
    //     const container = document.createElement("div");
    //     container.className = "headDetailContainer";
        
    //     const labelElement = document.createElement("div");
    //     labelElement.innerText = `${detail.label}:`;
    //     labelElement.className = "headLabel";

    //     const textElement = document.createElement("span");
    //     textElement.innerText = detail.value;
    //     textElement.className = "headText";

    //     container.appendChild(labelElement);
    //     container.appendChild(textElement);
    //     mainHead.appendChild(container);
    // }

}