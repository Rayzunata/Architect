
import { game } from "../../game/game.js";
import { locationsRegistry } from "../../registries/locationsRegistry.js";
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


import { createFramework } from "../buildFramework.js";

export function renderMiningFramework() {

    createFramework({
        frameworkName: "mining",
        title: "~ Mining ~",

        onRender: renderMiningSelect
    });
}

function renderMiningSelect() {

    const location = locationsRegistry[game.location.current];

    const selectContainer = document.getElementById("miningSelectContainer");

    const activities = location?.activities; //(location?.activities;) prüft ob werte enthalten

    if (!Array.isArray(activities) || activities.length === 0) {
        return;
    }

    for (const activity of activities) {

        if (activity === "mining") {

            const miningResources = location.resources?.mining;

            if (!Array.isArray(miningResources) || miningResources.length === 0) {
                continue;
            }

            for (const resource of miningResources) {

                const miningItem = document.createElement("button");
                miningItem.className = "button";
                miningItem.innerText = oreRegistry[resource].name;

                selectContainer.appendChild(miningItem);
            }
        }
    }
}
