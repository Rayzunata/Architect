
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


export function renderScavenge() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Scavenge";

    container.appendChild(header);


}
