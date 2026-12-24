
import { createModifier } from "../factories/modifiersFactory.js";

export const modifiersRegistry = {
    cold: createModifier({
        id: "cold",
        name: "Cold",
        description: "This region is cold, which affects the gathering and crafting bonuses.",
        type: "climate",
        bonuses: {
            gathering: {
                wood: -10,
                stone: -10,
                food: -10
            },
            crafting: {
                weapons: -10,
                armor: -10,
                tools: -10
            }
        }
    }),
    highAltitude: createModifier({
        id: "highAltitude",
        name: "High Altitude",
        description: "This region is at a high altitude, which affects the gathering and crafting bonuses.",
        type: "terrain",
        bonuses: {
            gathering: {
                wood: -5,
                stone: -5,
                food: -5
            },
            crafting: {
                weapons: -5,
                armor: -5,
                tools: -5
            }
        }
    }),
}