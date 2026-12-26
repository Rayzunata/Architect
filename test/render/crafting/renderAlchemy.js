import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderAlchemyFramework() {

    createFramework({
        frameworkName: "alchemy",
        title: "~ Alchemy ~",

        onRender: renderAlchemySelect
    });
}



export function renderAlchemySelect() {


}