
const defaultNpcConfig = {
    id: "npc_default",

    // IDENTITÄT
    name: "Default NPC",
    title: "Weltbewohner",
    icon: "img/icons/iconNpc.svg",
    image: "img/defaultNPC.png",
    description: "",

    age: null,

    profession: "none",
    location: "unknown",

    // PERSÖNLICHKEIT
    personality: [],

    traits: {
        friendliness: 50,
        patience: 50,
        greed: 0,
        courage: 50
    },

    likes: [],
    dislikes: [],

    // DIALOG
    dialog: {
        greeting: [],
        default: [],
        farewell: []
    },

    // FRAKTION
    faction: "",

    // SHOP
    shopinventory: "",

    // QUESTS
    quests: [],

    // BEZIEHUNG
    relationship: {
        value: 0,
        min: -100,
        max: 100
    },

    // TAGESABLAUF
    schedule: {
        morning: "unknown",
        afternoon: "unknown",
        evening: "unknown",
        night: "unknown"
    },

    // FREISCHALTUNG
    unlock: {
        unlocked: true,
        condition: null
    }
};


// ==========================================
// NPC FACTORY
// ==========================================

export function npcsFactory(config = {}) {

    return {
        ...defaultNpcConfig,
        ...config,

        // Verschachtelte Objekte zusammenführen
        traits: {
            ...defaultNpcConfig.traits,
            ...config.traits
        },

        dialog: {
            ...defaultNpcConfig.dialog,
            ...config.dialog
        },

        relationship: {
            ...defaultNpcConfig.relationship,
            ...config.relationship
        },

        schedule: {
            ...defaultNpcConfig.schedule,
            ...config.schedule
        },

        unlock: {
            ...defaultNpcConfig.unlock,
            ...config.unlock
        },

        // Arrays übernehmen oder Standardwerte verwenden
        personality: [...(config.personality ?? defaultNpcConfig.personality)],
        likes: [...(config.likes ?? defaultNpcConfig.likes)],
        dislikes: [...(config.dislikes ?? defaultNpcConfig.dislikes)],
        quests: [...(config.quests ?? defaultNpcConfig.quests)]
    };
}
