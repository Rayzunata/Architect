
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


import { createFramework } from "../buildFramework.js";

export function renderHuntingFramework() {

    createFramework({
        frameworkName: "hunting",
        title: "~ Hunting ~",

        onRender: renderHuntingSelect
    });
}

function renderHuntingSelect(){
    
}
