


//######################### CONCEPT ############################

//- standard gebäude für skills boni gelten im rahmen zb. kapazität oder geschwindiggeit

//- buff gebäude wirken sich entweder punktuell oder auf generelle bestandteile der welt aus 
// z.b. +geschwindigkeit alle gebäude/ +Kapazität gebäude XY


//Gebäude Entwurf
const defaults = {
    id: "default",
    name: "Default Building",
    description: "Das Default Gebäude",
    type: "",
    img: "",
    icon: "",

    skill: "none",

    modifiers : [
        "",

    ],

    bonus: "", // name oder id
    bonusvalue: "", // wert
    bonusmodifier: "", // add, subtr, mult, div

    cost: "", // welches item etc.
    costvalue: "", // wert
}

// erstellt gebäude die für skills wie smelting benötigt werden
function createSkillBuilding(data = {}){

    return {

        ...defaults,
        ...data,

        // tags: [
        //     ...defaults.tags,
        //     ...(data.tags ?? [])
        // ],
        // modifiers: [
        //     ...defaults.modifiers,
        //     ...(data.modifiers ?? [])
        // ],
        // properties: {
        //     ...defaults.properties,
        //     ...(data.properties ?? {})
        // }

    };

}

function createBuilding(){
    
}

// erstellt die gebäude die boni geben
function createSkillBonusBuilding(){

    
    
}

// die tatsächliche Factory
export function buildingFactory(data = {}){


        return createSkillBuilding({
            category: "skill",
            img: "",
            //description: "",
            //color: "#bab2ab",
            
            ...data
        });


}