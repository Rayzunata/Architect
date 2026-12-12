
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


export function renderHerbalism() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Herbalism";

    container.appendChild(header);


}
