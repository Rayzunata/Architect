import { game } from "../../game/game.js";

import { locationsRegistry } from "../../registries/locationsRegistry.js";


import { createFramework } from "../buildFramework.js";

export function renderQuestFramework() {

    createFramework({
        frameworkName: "quest",
        title: "~ Quests ~",

        onRender: renderQuestsSelect
    });
}



export function renderQuestsSelect() {


}
