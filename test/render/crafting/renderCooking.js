import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderCookingFramework() {

    createFramework({
        frameworkName: "cooking",
        title: "~ Cooking ~",

        onRender: renderCookingSelect
    });
}



export function renderCookingSelect() {


}