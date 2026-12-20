import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderSewingFramework() {

    createFramework({
        frameworkName: "sewing",
        title: "~ Sewing ~",

        onRender: renderSewingSelect
    });
}



export function renderSewingSelect() {


}