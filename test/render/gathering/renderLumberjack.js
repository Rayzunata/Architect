
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


import { createFramework } from "../buildFramework.js";

export function renderLumberjackFramework() {

    createFramework({
        frameworkName: "lumberjack",
        title: "~ Lumberjack ~",

        onRender: renderLumberjackSelect
    });
}

function renderLumberjackSelect(){
    
}
