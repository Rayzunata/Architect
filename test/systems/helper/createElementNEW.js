

export function createElementNEW(elem, id = "", className = "", text = "") {

    // HTML-Element erstellen
    const element = document.createElement(elem);

    // CSS-ID / CSS-Klasse und Textinhalt setzen
    element.id = id;
    element.className = className;
    element.innerText = text;

    return element;
}