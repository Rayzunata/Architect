
import { renderHead } from "./render/renderHead.js";
import { renderLeftNav } from "./render/renderLeftNav.js";
import { renderFooter } from "./render/renderFooter.js";

function initGame(){

    //load

    renderHead();
    
    renderLeftNav();

    renderFooter();

}

initGame();