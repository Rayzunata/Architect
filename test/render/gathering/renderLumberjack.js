
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


export function renderLumberjack() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Lumberjack";

    container.appendChild(header);


}
