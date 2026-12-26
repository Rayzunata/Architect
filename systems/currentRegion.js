
import { game } from "../game/game.js";
import { renderHead } from "../render/renderHead.js";

export const currentRegion = {

    set(region) {

        game.region.current = region.id;
        game.settlement.current = region.settlements[0];
        game.district.current = "";

        renderHead();

    },

    get() {

        return game.region.current;

    }

};