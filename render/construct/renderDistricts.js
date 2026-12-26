
import { game } from "../../game/game.js";
import { settlementsRegistry } from "../../registries/settlementsRegistry.js";
import { districtsRegistry } from "../../registries/districtsRegistry.js";
import { npcsRegistry } from "../../registries/npcsRegistry.js";
import { modifiersRegistry } from "../../registries/modifiersRegistry.js";
//Systems
import { currentDistrict } from "../../systems/currentDistrict.js";

import { createFramework } from "../buildFramework.js";

export function renderDistrictFramework() {

    createFramework({
        frameworkName: "district",
        title: "~ Districts ~",

        onRender: renderDistrictSelect
    });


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

export function renderDistrictSelect() {

    const settlement = settlementsRegistry[game.settlement.current];

    const selectContainer = document.getElementById("districtSelectContainer");

    selectContainer.replaceChildren();

    // Prüfen, ob Distrikte vorhanden sind
    if (!settlement.districts || settlement.districts.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.innerText = "Keine Distrikte vorhanden.";

        selectContainer.appendChild(emptyMessage);
        return;
    }

    for (const [index,districtID] of settlement.districts.entries()) {
        
        const district = districtsRegistry[districtID];
        
        const districtItem = document.createElement("button");
        districtItem.className = game.district.current === districtID ? "districtSelectButton active" : "districtSelectButton";
        districtItem.innerText = district.name;
        
        districtItem.addEventListener("click", function() {
        
        
            selectContainer.querySelectorAll(".districtSelectButton").forEach(function(button) {
                button.className = "districtSelectButton";
            });
        
                this.className = "districtSelectButton active";
        
                renderDistrictDetails(district);

                //Bei klick auf ein District wird es als aktuelles gesetzt
                currentDistrict.set(district);
        
        });
        
        selectContainer.appendChild(districtItem);
        
        if (index === 0) {
            renderDistrictDetails(district);
        }
    }
}


function renderDistrictDetails(district) {

    const districtDetails = [
        {
            label: "Descr.: ",
            value: district.description,
            className: "districtDescription"

        },
        
    ];

    const districtDetailsContainer = document.getElementById("districtDetailsContainer");
    districtDetailsContainer.replaceChildren();

    //############ AUFBAU ##################

    const districtView = document.createElement("div");
    districtView.className = "districtView";

    const districtEdit = document.createElement("div");
    districtEdit.className = "districtEdit";

        //DEBUG
        const editText = document.createElement("div");
        editText.innerText = "districtEdit";
        districtEdit.appendChild(editText);

    districtDetailsContainer.appendChild(districtView);
    districtDetailsContainer.appendChild(districtEdit);
    //##############################

    districtDetails.forEach(function(detail) {
        districtView.appendChild(
            createDetailRow(
                detail.label,
                detail.value,
                detail.className
            )
        );
    });

    districtView.appendChild(createSeparationLine());

    districtView.appendChild(
                createArrayDetail(
                    "Modifiers:",
                    district.modifiers,
                    "districtModifiers",
                    modifiersRegistry
                )
            );

    districtView.appendChild(createSeparationLine());

    districtView.appendChild(
                createArrayDetail(
                    "NPCs:",
                    district.npcs,
                    "districtNpcs",
                    npcsRegistry
                )
            );
    
    districtView.appendChild(createSeparationLine());

    //########### SCHALTFLAECHEN #########
    
        
}