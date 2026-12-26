
import { game } from "../game/game.js";
import { renderHead } from "../render/renderHead.js";

export const currentRegion = {

    set(region) {

        game.region.current = region.id;

        renderHead();

    },

    get() {

        return game.region.current;

    }

};