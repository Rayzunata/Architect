

const defaultModifiers = [
    {
        name: "Default Modifier",
        description: "This is a default modifier for testing purposes.",
        type: "default",
        bonuses: {
            gathering: {
                efficiency: 1.0,
                yield: 1.0,
                speed: 1.0
            },
            crafting: {
                efficiency: 1.0,
                quality: 1.0,
                speed: 1.0
            },
            combat: {
                damage: 1.0,
                defense: 1.0,
                experience: 1.0
            }
        }
    }
];

export function createModifier(data = {}) {
    return {
        ...defaultModifiers[0],
        ...data,
        id: data.id || generateId()
    };
}