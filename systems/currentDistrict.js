

import { game } from "../game/game.js";
import { renderHead } from "../render/renderHead.js";

export const currentDistrict = {

    set(district) {

        game.district.current = district.id;

        renderHead();

    },

    get() {

        return game.district.current;

    }

};

