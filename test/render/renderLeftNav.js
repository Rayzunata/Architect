
import {renderRegionFramework, renderRegionSelect} from "./renderRegion_OLD.js";

//hero
import { renderInventory } from "./hero/renderInventory.js";


//construct
import { renderRegionsOverview } from "../render/construct/renderRegionsOverview.js";
import { renderSettlements } from "./construct/renderSettlements.js";
//import { renderLocations } from "./renderLocations.js";

//people
import { renderNpcs } from "./people/renderNpcs.js";

//gathering
import { renderMining } from "./gathering/renderMining_test.js";
import { renderLumberjack } from "./gathering/renderLumberjack.js";
import { renderHerbalism } from "./gathering/renderHerbalism.js";
import { renderHunting } from "./gathering/renderHunting.js";
import { renderFishing } from "./gathering/renderFishing.js";
import { renderScavenge } from "./gathering/renderScavenge.js";

//crafting

import { game } from "../game/game.js";
import { regionsRegistry } from "../registries/regionsRegistry.js";


const navItems = [

    //hero
    {
        type: "header",
        name: "Hero"

    },
    {
        type: "item",
        name: "Hero",
        action: renderInventory

    },
    {
        type: "item",
        name: "Inventory",
        action: renderInventory

    },
    {
        type: "item",
        name: "Bank",
        action: renderInventory

    },
    // construct
    {
        type: "header",
        name: "Construct"
    },
    {
        type: "item",
        name: "Regions",
        action: renderRegionsOverview
    },
    {
        type: "item",
        name: "Settlements",
        action: renderSettlements
    },
    {
        type: "item",
        name: "Districts",
        action: "renderDistricts"
    },
    {
        type: "item",
        name: "Buildings",
        action: "renderBuildings"
    },

    // people
    {
        type: "header",
        name: "People"
    },
    {
        type: "item",
        name: "NPCs",
        action: renderNpcs
    },
    {
        type: "item",
        name: "Quests",
        action: "renderQuests"
    },

    // gathering
    {
        type: "header",
        name: "Gathering"
    },
    {
        type: "item",
        name: "Mining",
        action: renderMining
    },
    {
        type: "item",
        name: "Lumberjack",
        action: renderLumberjack
    },
    {
        type: "item",
        name: "Herbalism",
        action: renderHerbalism
    },
    {
        type: "item",
        name: "Hunting",
        action: renderHunting
    },
    {
        type: "item",
        name: "Fishing",
        action: renderFishing
    },
    {
        type: "item",
        name: "Scavenge",
        action: renderScavenge
    },

    // crafting
    {
        type: "header",
        name: "Crafting"
    },
    {
        type: "item",
        name: "Smelting",
        action: "renderSmelting"
    },
    {
        type: "item",
        name: "Woodwork",
        action: "renderWoodwork"
    },
    {
        type: "item",
        name: "Alchemy",
        action: "renderAlchemy"
    },
    {
        type: "item",
        name: "Hideworking",
        action: "renderHideworking"
    },
    {
        type: "item",
        name: "Sewing",
        action: "renderSewing"
    },
    {
        type: "item",
        name: "Cooking",
        action: "renderCooking"
    }
];

export function renderLeftNav() {

    const nav = document.getElementById("leftNavContainer");

    navItems.forEach(function(item) {

        // Überschrift
        if (item.type === "header") {

            const heading = document.createElement("h3");

            heading.textContent = item.name;
            heading.className = "navHeader";

            nav.appendChild(heading);

        }

        // Normaler Menüpunkt
        else if (item.type === "item") {

            const button = document.createElement("button");

            button.textContent = item.name;
            button.className = "button";

            button.addEventListener("click", function() {

                console.log(item.name);

                item.action();

            });

            nav.appendChild(button);

        }

    });

}


