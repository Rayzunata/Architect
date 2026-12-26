
import { game } from "../../game/game.js";
//Registries
import { regionsRegistry } from "../../registries/regionsRegistry.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js"
import { locationsRegistry } from "../../registries/locationsRegistry.js";
import { districtsRegistry } from "../../registries/districtsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";
import { modifiersRegistry } from "../../registries/modifiersRegistry.js";
//Systems
import { createFramework } from "../buildFramework.js";
import { currentSettlement } from "../../systems/currentSettlement.js";

export function renderSettlementFramework() {

    createFramework({
        frameworkName: "settlement",
        title: "~ Settlements ~",

        onRender: renderSettlementSelect
    });
}


export function renderSettlementSelect() {

    const region = regionsRegistry[game.region.current];

    const selectContainer = document.getElementById("settlementSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Settlements vorhanden sind
    if (!region.settlements || region.settlements.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Settlements vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const [index,settlementID] of region.settlements.entries()) {
    
            const settlement = settlementsRegistry[settlementID];
    
            const settlementItem = document.createElement("button");
            settlementItem.className = index === 0 ? "settlementSelectButton active" : "settlementSelectButton";
            settlementItem.innerText = settlement.name;
    
            settlementItem.addEventListener("click", function() {
    
    
                selectContainer.querySelectorAll(".settlementSelectButton").forEach(function(button) {
                    button.className = "settlementSelectButton";
                });
    
                this.className = "settlementSelectButton active";
    
                renderSettlementDetails(settlement);
    
                });
    
            selectContainer.appendChild(settlementItem);
    
            if (index === 0) {
                renderSettlementDetails(settlement);
            }
        }
}

//################# Anzeige der Settlementdetails ####################
function createDetailRow(label, value, className) {

    const container = document.createElement("div");
    container.className = className;

    const labelElement = document.createElement("p");
    labelElement.className = `${className}Label`;
    labelElement.textContent = label;

    const valueElement = document.createElement("p");
    valueElement.className = `${className}Text`;
    valueElement.textContent = value;

    container.appendChild(labelElement);
    container.appendChild(valueElement);

    return container;
}

//################## Anzeige der Arraydetails ####################
function createArrayDetail(label, array, className,registry) {

    const container = document.createElement("div");
    container.className = className;

    const labelElement = document.createElement("p");
    labelElement.className = `${className}Label`;
    labelElement.textContent = label;

    const listElement = document.createElement("ul");
    listElement.className = `${className}List`;

    array.forEach(function(item) {

        const listItem = document.createElement("li");
        listItem.textContent = registry[item]?.name || item;

        listElement.appendChild(listItem);

        if(registry === npcsRegistry){

            listItem.textContent +=  " ~ " + (registry[item]?.title || "No Title");
            listElement.appendChild(listItem);
        }

    });

    container.appendChild(labelElement);
    container.appendChild(listElement);

    return container;
}


//################## Anzeige der Trennlinie ####################
function createSeparationLine() {

    const lineSepparation = document.createElement("hr");
    lineSepparation.className = "lineSepparation";

    return lineSepparation;
}

function renderSettlementDetails(settlement) {

    const settlementDetails = [
        {
            label: "Descr.: ",
            value: settlement.description,
            className: "settlementDescription"

        },
        {
            label: "Wealth: ",
            value: settlement.wealth,
            className: "settlementWealth"
        },
        { 
            label: "Type: ", 
            value: settlement.type,
            className: "settlementType"
        },
        { 
            label: "Faction: ", 
            value: settlement.faction,
            className: "settlementFaction"
        },
        
    ];

    const settlementDetailsContainer = document.getElementById("settlementDetailsContainer");
    settlementDetailsContainer.replaceChildren();

    //############ AUFBAU ##################

    const settlementView = document.createElement("div");
    settlementView.className = "settlementView";

    const settlementEdit = document.createElement("div");
    settlementEdit.className = "settlementEdit";

        //DEBUG
        const editText = document.createElement("div");
        editText.innerText = "settlementEdit";
        settlementEdit.appendChild(editText);

    settlementDetailsContainer.appendChild(settlementView);
    settlementDetailsContainer.appendChild(settlementEdit);
    //##############################

    settlementDetails.forEach(function(detail) {
        settlementView.appendChild(
            createDetailRow(
                detail.label,
                detail.value,
                detail.className
            )
        );
    });

    settlementView.appendChild(createSeparationLine());

    settlementView.appendChild(
            createArrayDetail(
                "NPCs:",
                settlement.npcs,
                "settlementNpcs",
                npcsRegistry
            )
        );

    settlementView.appendChild(createSeparationLine());

    settlementView.appendChild(
            createArrayDetail(
                "Modifiers:",
                settlement.modifiers,
                "settlementModifiers",
                modifiersRegistry
            )
        );

    settlementView.appendChild(createSeparationLine());

    settlementView.appendChild(
            createArrayDetail(
                "Locations:",
                settlement.locations,
                "settlementLocations",
                locationsRegistry
            )
        );

    settlementView.appendChild(createSeparationLine());

    settlementView.appendChild(
            createArrayDetail(
                "Districts:",
                settlement.districts,
                "settlementDistricts",
                districtsRegistry
            )
        );

    settlementView.appendChild(createSeparationLine());

    //########### SCHALTFLAECHEN #########
    
        const setSettlementButton = document.createElement("button");
        setSettlementButton.className = "setSettlementButton";
        setSettlementButton.innerText = "Set as current"
    
        setSettlementButton.addEventListener("click",function(){
    
            currentSettlement.set(settlement);
    
        });
    
        settlementView.appendChild(setSettlementButton);
}