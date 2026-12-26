import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderSmeltingFramework() {

    createFramework({
        frameworkName: "smelting",
        title: "~ Smelting ~",

        onRender: renderSmeltingSelect
    });
}



export function renderSmeltingSelect() {


}