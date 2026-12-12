



export function renderCooking() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Cooking";

    container.appendChild(header);


}
