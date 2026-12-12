


export function renderQuests() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Quests";

    container.appendChild(header);


}
