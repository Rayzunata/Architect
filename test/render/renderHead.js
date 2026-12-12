
import { game } from "../game/game.js";

export function renderHead(){

    const mainHead = document.getElementById("mainHead");

    mainHead.innerText = "Current Region : " + game.region.current;
}