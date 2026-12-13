
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


import { createFramework } from "../buildFramework.js";

export function renderMiningFramework() {

    createFramework({
        frameworkName: "mining",
        title: "~ Mining ~",

        onRender: renderMiningSelect
    });
}

function renderMiningSelect(){
    
}
