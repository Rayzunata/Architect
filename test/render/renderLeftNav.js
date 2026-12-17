

//hero
import { renderHeroFramework } from "./hero/renderHero.js";

//construct
import { renderRegionFramework } from "../render/construct/renderRegionsOverview.js";
import { renderSettlementFramework } from "./construct/renderSettlements.js";
import { renderDistrictFramework } from "./construct/renderDistricts.js";
import { renderBuildingsFramework } from "./construct/renderBuildings.js";
import { renderLocationsFramework } from "./construct/renderLocations.js";

//people
import { renderNpcFramework } from "./people/renderNpcs.js";
import { renderQuests } from "./people/renderQuests.js";

//gathering
import { renderMiningFramework } from "./gathering/renderMining_test.js";
import { renderLumberjackFramework } from "./gathering/renderLumberjack.js";
import { renderHerbalismFramework } from "./gathering/renderHerbalism.js";
import { renderHuntingFramework } from "./gathering/renderHunting.js";
import { renderFishingFramework } from "./gathering/renderFishing.js";
import { renderScavengeFramework } from "./gathering/renderScavenge.js";

//crafting
import { renderAlchemy } from "./crafting/renderAlchemy.js";
import { renderCooking } from "./crafting/renderCooking.js";
import { renderHideworking } from "./crafting/renderHideworking.js";
import { renderSewing } from "./crafting/renderSewing.js";
import { renderSmelting } from "./crafting/renderSmelting.js";
import { renderWoodworking } from "./crafting/renderWoodworking.js";





const navItems = [

    //hero
    {
        type: "header",
        name: "Hero",
        icon: "../img/icons/logo.svg",

    },
    {
        type: "item",
        name: "Hero",
        action: renderHeroFramework,
        icon: "../img/icons/iconLocation.svg",

    },

    // construct
    {
        type: "header",
        name: "Construct",
        icon: "../img/icons/logo.svg",
    },
    {
        type: "item",
        name: "Regions",
        action: renderRegionFramework
    },
    {
        type: "item",
        name: "Settlements",
        action: renderSettlementFramework
    },
    {
        type: "item",
        name: "Districts",
        action: renderDistrictFramework
    },
    {
        type: "item",
        name: "Locations",
        action: renderLocationsFramework
    },
    {
        type: "item",
        name: "Buildings",
        action: renderBuildingsFramework
    },

    // people
    {
        type: "header",
        name: "People",
        icon: "../img/icons/logo.svg",
    },
    {
        type: "item",
        name: "NPCs",
        action: renderNpcFramework
    },
    {
        type: "item",
        name: "Quests",
        action: renderQuests
    },

    // gathering
    {
        type: "header",
        name: "Gathering",
        icon: "../img/icons/logo.svg",
    },
    {
        type: "item",
        name: "Mining",
        action: renderMiningFramework
    },
    {
        type: "item",
        name: "Lumberjack",
        action: renderLumberjackFramework
    },
    {
        type: "item",
        name: "Herbalism",
        action: renderHerbalismFramework
    },
    {
        type: "item",
        name: "Hunting",
        action: renderHuntingFramework
    },
    {
        type: "item",
        name: "Fishing",
        action: renderFishingFramework
    },
    {
        type: "item",
        name: "Scavenge",
        action: renderScavengeFramework
    },

    // crafting
    {
        type: "header",
        name: "Crafting",
        icon: "../img/icons/logo.svg",
    },
    {
        type: "item",
        name: "Smelting",
        action: renderSmelting
    },
    {
        type: "item",
        name: "Woodwork",
        action: renderWoodworking
    },
    {
        type: "item",
        name: "Alchemy",
        action: renderAlchemy
    },
    {
        type: "item",
        name: "Hideworking",
        action: renderHideworking
    },
    {
        type: "item",
        name: "Sewing",
        action: renderSewing
    },
    {
        type: "item",
        name: "Cooking",
        action: renderCooking
    }
];

export function renderLeftNav() {

    const nav = document.getElementById("leftNavContainer");

    navItems.forEach(function(item) {

        // Überschrift
        if (item.type === "header") {

            const navHeaderContainer = document.createElement("div");
            navHeaderContainer.className = "navHeaderContainer";

            const heading = document.createElement("h3");
            heading.textContent = item.name;
            heading.className = "navHeader";

            const icon = document.createElement("img");
            icon.src = item.icon;
            icon.className = "navIcons";

            navHeaderContainer.appendChild(icon);
            navHeaderContainer.appendChild(heading);
            nav.appendChild(navHeaderContainer);
            

        }

        // Normaler Menüpunkt
        else if (item.type === "item") {

            const navItemContainer = document.createElement("div");
            navItemContainer.className = "navItemContainer";

            const leftNavButton = document.createElement("button");
            leftNavButton.textContent = item.name;
            leftNavButton.className = "leftNavButton";

            const icon = document.createElement("img");
            icon.src = item.icon;
            icon.className = "navIcons";

            leftNavButton.addEventListener("click", function() {


                item.action();

            });

            navItemContainer.appendChild(icon);
            navItemContainer.appendChild(leftNavButton);
            
            nav.appendChild(navItemContainer);

        }

    });

}


