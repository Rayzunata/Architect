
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

    for (const detail of headDetails) {
        const container = document.createElement("div");
        container.className = "headDetailContainer";
        
        const labelElement = document.createElement("div");
        labelElement.innerText = `${detail.label}:`;
        labelElement.className = "headLabel";

        const textElement = document.createElement("span");
        textElement.innerText = detail.value;
        textElement.className = "headText";

        container.appendChild(labelElement);
        container.appendChild(textElement);
        mainHead.appendChild(container);
    }


    // const currentWorld = game.world.current;
    // const world = document.createElement("div");
    // world.innerText = "Current World : " + currentWorld;

    // const currentRegion = game.region.current;
    // const region = document.createElement("div");
    // region.innerText = "Current Region : " + currentRegion;

    // const currentSettlement = game.settlement.current;
    // const settlement= document.createElement("div");
    // settlement.innerText = "Current Settlement : " + currentSettlement;

    // const currentDistrict = game.district.current;
    // const district= document.createElement("div");
    // district.innerText = "Current District : " + currentDistrict;

    // mainHead.appendChild(world);
    // mainHead.appendChild(region);
    // mainHead.appendChild(settlement);
    // mainHead.appendChild(district);

}