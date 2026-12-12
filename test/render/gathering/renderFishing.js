
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


export function renderFishing() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Fishing";

    container.appendChild(header);


}
