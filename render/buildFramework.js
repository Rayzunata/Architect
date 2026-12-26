
export function createFramework({
    mainContainerID = "mainMiddle",
    frameworkName,
    title,
    containers = ["Select", "Details"],
    onRender
}) {

    const mainContainer = document.getElementById(mainContainerID);
    mainContainer.replaceChildren();

    // Hauptcontainer
    const frameworkContainer = document.createElement("div");
    frameworkContainer.className = `${frameworkName}Container`;
    frameworkContainer.id = `${frameworkName}Container`;

    // Titelcontainer
    const topContainer = document.createElement("div");
    topContainer.className = `${frameworkName}TopContainer`;
    topContainer.id = `${frameworkName}TopContainer`;
    topContainer.innerText = title;

    frameworkContainer.appendChild(topContainer);

    // Untercontainer dynamisch erstellen
    for (const containerName of containers) {

        const container = document.createElement("div");

        container.className = `${frameworkName}${containerName}Container`;
        container.id = `${frameworkName}${containerName}Container`;

        frameworkContainer.appendChild(container);
    }

    mainContainer.appendChild(frameworkContainer);

    // Callback nach dem Erstellen
    if (onRender) {
        onRender();
    }

    return frameworkContainer;
}
