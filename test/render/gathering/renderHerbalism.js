import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderHerbalismFramework() {

    createFramework({
        frameworkName: "herbalism",
        title: "~ Herbalism ~",

        onRender: renderHerbalismSelect
    });
}



export function renderHerbalismSelect() {


}