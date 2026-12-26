//######################################################################################
//
//######################################################################################

const defaults = {

    id: "default",
    name: "default",
    description: "",
    type: "gathering",
    category: "default", //z.b mining/woodcutting etc.

    itemId: "default",
    baseAmount: 1,
    baseDuration: 5000,
    modifierDuration: 0,
    

};

export function createGatheringAction(data = {}) {

    return {

        ...defaults,
        ...data,

    };
};