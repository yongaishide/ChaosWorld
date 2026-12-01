ServerEvents.recipes((event) => {
    // 先移除 data 里重复的同款配方，避免同一配方加载两份
    event.remove({ id: 'botania:runic_altar/runes_1' })
    event.remove({ id: 'botania:terrestrial_agglomeration_plate/elven_gateway_core' })

    //精灵门核心：
    event.custom({
        type: 'botania:terra_plate',
        ingredients: [
            { item: 'chaosworld_core:nature_gemstone' },
            { item: 'chaosworld_core:ingot_tech_5' },
            { item: 'chaosworld_core:ingot_tech_5' },
            { item: 'botania:livingwood_log' },
            { item: 'botania:livingwood_log' }
        ],
        mana: 500000,
        result: { count: 1, id: 'botania:alfheim_portal' }
    })

    // 元素符文
    event.custom({
        type: 'botania:runic_altar',
        ingredients: [
            { item: 'botania:rune_water' },
            { item: 'botania:rune_fire' },
            { item: 'botania:rune_earth' },
            { item: 'botania:rune_air' },
            { item: 'botania:rune_mana' }
        ],
        mana: 8000,
        return_runes: true,
        output: { count: 1, id: 'chaosworld_core:runes_1' }
    })
})
