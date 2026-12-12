
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


export function renderHunting() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Hunting";

    container.appendChild(header);


}
