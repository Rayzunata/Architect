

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
import { renderQuestFramework } from "./people/renderQuests.js";

//gathering
import { renderMiningFramework } from "./gathering/renderMining_test.js";
import { renderLumberjackFramework } from "./gathering/renderLumberjack.js";
import { renderHerbalismFramework } from "./gathering/renderHerbalism.js";
import { renderHuntingFramework } from "./gathering/renderHunting.js";
import { renderFishingFramework } from "./gathering/renderFishing.js";
import { renderScavengeFramework } from "./gathering/renderScavenge.js";

//crafting
import {  renderAlchemyFramework } from "./crafting/renderAlchemy.js";
import {  renderCookingFramework } from "./crafting/renderCooking.js";
import {  renderHideworkingFramework } from "./crafting/renderHideworking.js";
import {  renderSewingFramework } from "./crafting/renderSewing.js";
import {  renderSmeltingFramework } from "./crafting/renderSmelting.js";
import {  renderWoodworkingFramework } from "./crafting/renderWoodworking.js";


const imgPath = "../test/img/icons/";



const navItems = [

    //hero
    {
        type: "header",
        name: "Hero",
        icon: imgPath + "logo.svg",

    },
    {
        type: "item",
        name: "Hero",
        action: renderHeroFramework,
        icon: imgPath + "iconHero.svg",

    },

    // construct
    {
        type: "header",
        name: "Construct",
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Regions",
        action: renderRegionFramework,
        icon: imgPath + "iconRegion.svg",
    },
    {
        type: "item",
        name: "Settlements",
        action: renderSettlementFramework,
        icon: imgPath + "iconCity.svg",
    },
    {
        type: "item",
        name: "Districts",
        action: renderDistrictFramework,
        icon: imgPath + "iconTrade.svg",
    },
    {
        type: "item",
        name: "Locations",
        action: renderLocationsFramework,
        icon: imgPath + "iconLocation.svg",
    },
    {
        type: "item",
        name: "Buildings",
        action: renderBuildingsFramework,
        icon: imgPath + "iconBuildings.svg",
    },

    // people
    {
        type: "header",
        name: "People",
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "NPCs",
        action: renderNpcFramework,
        icon: imgPath + "iconNpc.svg",
    },
    {
        type: "item",
        name: "Quests",
        action: renderQuestFramework,
        icon: imgPath + "logo.svg",
    },

    // gathering
    {
        type: "header",
        name: "Gathering",
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Mining",
        action: renderMiningFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Lumberjack",
        action: renderLumberjackFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Herbalism",
        action: renderHerbalismFramework,
        icon: imgPath + "iconHerb.svg",
    },
    {
        type: "item",
        name: "Hunting",
        action: renderHuntingFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Fishing",
        action: renderFishingFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Scavenge",
        action: renderScavengeFramework,
        icon: imgPath + "logo.svg",
    },

    // crafting
    {
        type: "header",
        name: "Crafting",
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Smelting",
        action: renderSmeltingFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Woodwork",
        action: renderWoodworkingFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Alchemy",
        action: renderAlchemyFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Hideworking",
        action: renderHideworkingFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Sewing",
        action: renderSewingFramework,
        icon: imgPath + "logo.svg",
    },
    {
        type: "item",
        name: "Cooking",
        action: renderCookingFramework,
        icon: imgPath + "logo.svg",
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


