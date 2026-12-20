
import { buildingFactory } from "../factories/buildingFactory.js";

export const buildingRegistry = {

    forge: buildingFactory({
        name: "Forged",

    }),
    sawmill: buildingFactory({
        name: "Sawmill",

    }),

}

