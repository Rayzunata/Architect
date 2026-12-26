import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";

import { createFramework } from "../buildFramework.js";

export function renderFishingFramework() {

    createFramework({
        frameworkName: "fishing",
        title: "~ Fishing ~",

        onRender: renderFishingSelect
    });
}


export function renderFishingSelect() {


}