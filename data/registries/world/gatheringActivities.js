import {createGatheringAction} from "../../factories/economy/gatheringActionsFactory.js";

export const gatheringActivities = {

    miningCopper: createGatheringAction({
        id: "copper",
        name: "Kupfererz",
        description: "mine copper",

        category: "mining", //z.b mining/woodcutting etc.

        itemId: "resource:wood:ash:plank:massive:none:uncommon:9",

    }),
};