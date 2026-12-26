
import { game } from "../game/game.js";

export function renderHead(){

    const mainHead = document.getElementById("mainHead");
    mainHead.replaceChildren();

    //mainHead.innerText = "Current Region : " + game.region.current;

    const currentWorld = game.world.current;
    const world = document.createElement("div");
    world.innerText = "Current World : " + currentWorld;

    const currentRegion = game.region.current;
    const region = document.createElement("div");
    region.innerText = "Current Region : " + currentRegion;

    const currentSettlement = game.settlement.current;
    const settlement= document.createElement("div");
    settlement.innerText = "Current Settlement : " + currentSettlement;

    mainHead.appendChild(world);
    mainHead.appendChild(region);
    mainHead.appendChild(settlement);

}