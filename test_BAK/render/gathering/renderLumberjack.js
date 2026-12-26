

import { game } from "../../game/game.js";
import { locationsRegistry } from "../../registries/locationsRegistry.js";
import { woodRegistry } from "../../registries/woodRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderLumberjackFramework() {

    createFramework({
        frameworkName: "lumberjack",
        title: "~ Lumberjack ~",

        onRender: renderLumberjackSelect
    });
}

function renderLumberjackSelect() {

    const location = locationsRegistry[game.location.current];

    const selectContainer = document.getElementById("lumberjackSelectContainer");

    const activities = location?.activities; //(location?.activities;) prüft ob werte enthalten

    if (!Array.isArray(activities) || activities.length === 0) {
        return;
    }

    for (const activity of activities) {

        if (activity === "lumberjack") {

            const lumberjackResources = location.resources?.lumberjack;

            if (!Array.isArray(lumberjackResources) || lumberjackResources.length === 0) {
                continue;
            }

            for (const resource of lumberjackResources) {

                const lumberjackItem = document.createElement("button");
                lumberjackItem.className = "button";

                lumberjackItem.innerText = woodRegistry[resource].name;

                selectContainer.appendChild(lumberjackItem);
            }
        }
    }
}
