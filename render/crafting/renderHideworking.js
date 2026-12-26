import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderHideworkingFramework() {

    createFramework({
        frameworkName: "hideworking",
        title: "~ Hideworking ~",

        onRender: renderHideworkingSelect
    });
}



export function renderHideworkingSelect() {


}