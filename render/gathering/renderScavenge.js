
import { oreRegistry } from "../../registries/oreRegistryNEW.js";


import { createFramework } from "../buildFramework.js";

export function renderScavengeFramework() {

    createFramework({
        frameworkName: "scavenge",
        title: "~ Scavenge ~",

        onRender: renderScavengeSelect
    });
}

function renderScavengeSelect(){
    
}
