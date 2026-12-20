import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderWoodworkingFramework() {

    createFramework({
        frameworkName: "woodworking",
        title: "~ Woodworking ~",

        onRender: renderWoodworkingSelect
    });
}



export function renderWoodworkingSelect() {


}