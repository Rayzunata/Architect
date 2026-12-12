
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


export function renderMining() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Mining";

    container.appendChild(header);


}
