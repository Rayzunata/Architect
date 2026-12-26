
import { game } from "../game/game.js";
import { renderHead } from "../render/renderHead.js";

export const currentSettlement = {

    set(settlement) {

        game.settlement.current = settlement.id;

        renderHead();

    },

    get() {

        return game.settlement.current;

    }

};