


export function renderBuildings() {

    const container = document.getElementById("mainMiddle");
    container.replaceChildren();

    const header = document.createElement("h2");
    header.innerText ="Buildings";

    const reminder = document.createElement("div");
    reminder.innerText = "Gebäude die zukünftig für crafting genutzt werden wie z.b. schmelze/ trockenrahmen/ alchemiehütte etc."

    container.appendChild(header);
    container.appendChild(reminder);


}
