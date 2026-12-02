ServerEvents.recipes(event => {
    const POOL = 'mmcr_kubejs:small_assembler'

    /** 普通输入物品 */
    const item = (id, count) => ({
        type: 'minecraft:item', io: 'input', item: { item: id }, count: count || 1
    })
    /** 输出物品 */
    const out = (id, count) => ({
        type: 'minecraft:item', io: 'output', stack: { id: id, count: count || 1 }
    })
    /** 每 tick 消耗的 FE；tier = 配方等级（不写默认 1 级），写进 tags 供机器分级系统读取 */
    const power = (fe, tier) => ({
        type: 'neoforge:energy', io: 'input', fe_per_tick: fe,
        tags: ['mmcr_tier:' + (tier || 1)]
    })

    // 能量平板：32 FE/t，200 tick（10 秒）= 一共 640 FE
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,
        parallelized: false,
        requirements: [
            power(32, 1),
            item('extendedcrafting:redstone_ingot', 4),
            item('mekanism:basic_universal_cable', 6),
            item('immersiveengineering:coil_lv', 2),
            out('mekanism:energy_tablet', 2)
        ]
    }).id('small_assembler:energy_tablet')
    // ME驱动器
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,
        parallelized: false,
        requirements: [
            power(32, 1),
            item("chaosworld_core:plate_tech_1", 4),
            item("enderio:conduit", 6),
            item("ae2:engineering_processor", 2),
            out("ae2:drive", 1)
        ]
    }).id('small_assembler:drive')
    // 泰拉凝聚板
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("actuallyadditions:palis_crystal_block", 3),
            item("botania:mana_quartz", 4),
            item("botania:rune_water", 1),
            item("botania:rune_fire", 1),
            item("botania:rune_earth", 1),
            item("botania:rune_air", 1),
            item("botania:rune_mana", 1),
            out("botania:terra_plate", 1)
        ]
    }).id('small_assembler:terra_plate_1')
    // 泰拉凝聚板
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("actuallyadditions:palis_crystal_block", 3),
            item("botania:mana_quartz", 4),
            item("chaosworld_core:runes_1", 1),
            item("botania:rune_mana", 1),
            out("botania:terra_plate", 1)
        ]
    }).id('small_assembler:terra_plate_2')
    // 钻石熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("actuallyadditions:diamatine_crystal", 4),
            item("minecraft:blaze_powder", 4),
            item("ironfurnaces:gold_furnace", 1),
            item("chaosworld_core:plate_tech_1", 4),
            out("ironfurnaces:diamond_furnace", 1)
        ]
    }).id('small_assembler:diamond_furnace')
    // 绿宝石熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("actuallyadditions:emeradic_crystal", 4),
            item("enderio:redstone_alloy_ingot", 4),
            item("ironfurnaces:diamond_furnace", 1),
            item("chaosworld_core:plate_tech_2", 4),
            out("ironfurnaces:emerald_furnace", 1)
        ]
    }).id('small_assembler:emerald_furnace')
    // 水晶熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("ae2cs:purified_certus_quartz_crystal", 4),
            item("enderio:redstone_alloy_ingot", 4),
            item("ironfurnaces:diamond_furnace", 1),
            item("chaosworld_core:plate_tech_2", 4),
            out("ironfurnaces:crystal_furnace", 1)
        ]
    }).id('small_assembler:crystal_furnace')
    // 黑曜石熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("minecraft:obsidian", 4),
            item("minecraft:blaze_rod", 4),
            item("ironfurnaces:crystal_furnace", 1),
            item("chaosworld_core:plate_tech_3", 4),
            out("ironfurnaces:obsidian_furnace", 1)
        ]
    }).id('small_assembler:obsidian_furnace_1')
    // 黑曜石熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("minecraft:obsidian", 4),
            item("minecraft:blaze_rod", 4),
            item("ironfurnaces:emerald_furnace", 1),
            item("chaosworld_core:plate_tech_3", 4),
            out("ironfurnaces:obsidian_furnace", 1)
        ]
    }).id('small_assembler:obsidian_furnace_2')
    // 下界合金熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 1),    //32 FE/t
            item("minecraft:netherite_ingot", 4),
            item("powah:crystal_blazing", 4),
            item("ironfurnaces:obsidian_furnace", 1),
            item("chaosworld_core:plate_tech_3", 4),
            out("ironfurnaces:netherite_furnace", 1)
        ]
    }).id('small_assembler:netherite_furnace')
    // ATM熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 2),    //32 FE/t
            item("allthemodium:allthemodium_plate", 4),
            item("rainbowcompound:blazeite_ingot", 4),
            item("ironfurnaces:netherite_furnace", 1),
            item("chaosworld_core:plate_tech_4", 4),
            out("ironfurnaces:allthemodium_furnace", 1)
        ]
    }).id('small_assembler:allthemodium_furnace')
    // 振金熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 2),    //32 FE/t
            item("allthemodium:vibranium_plate", 4),
            item("rainbowcompound:blazeite_ingot", 4),
            item("ironfurnaces:allthemodium_furnace", 1),
            item("chaosworld_core:plate_tech_4", 4),
            out("ironfurnaces:vibranium_furnace", 1)
        ]
    }).id('small_assembler:vibranium_furnace')
    // 难得素熔炉
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 400,   //400 tick
        parallelized: false,
        requirements: [
            power(32, 2),    //32 FE/t
            item("allthemodium:unobtainium_plate", 4),
            item("rainbowcompound:blazeite_ingot", 4),
            item("ironfurnaces:vibranium_furnace", 1),
            item("chaosworld_core:plate_tech_4", 4),
            out("ironfurnaces:unobtainium_furnace", 1)
        ]
    }).id('small_assembler:unobtainium_furnace')
    // ME控制器
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(128, 2),    //128 FE/t
            item("data_energistics:data_meteorite_2", 4),
            item("chaosworld_core:circuit_processor", 3),
            item("chaosworld_core:ingot_tech_4", 1),
            out("ae2:controller", 1)
        ]
    }).id('small_assembler:ae2_controller')
    // 存储子系统外壳
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(128, 2),    //128 FE/t
            item("neoecoae:aluminum_alloy_casing", 1),
            item("ae2:sky_stone_block", 3),
            item("ae2omnicells:omni_link_processor", 2),
            out("neoecoae:storage_casing", 1)
        ]
    }).id('small_assembler:storage_casing')
    // 计算子系统外壳
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(128, 2),    //128 FE/t
            item("neoecoae:aluminum_alloy_casing", 1),
            item("ae2:sky_stone_block", 3),
            item("extendedae:concurrent_processor", 2),
            out("neoecoae:computation_casing", 1)
        ]
    }).id('small_assembler:computation_casing')
    // 合成子系统外壳
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(128, 2),    //128 FE/t
            item("neoecoae:black_tungsten_alloy_casing", 1),
            item("ae2:sky_stone_block", 3),
            item("ae2omnicells:omni_link_processor", 2),
            out("neoecoae:crafting_casing", 1)
        ]
    }).id('small_assembler:crafting_casing')
    // ECO-L4可拓展存储子系统主机
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(256, 2),    //128 FE/t
            item("neoecoae:storage_casing", 4),
            item("extendedae:ex_drive", 2),
            item("advanced_ae:quantum_alloy_plate", 2),
            item("appliedas:astral_processor", 16),
            out("neoecoae:storage_system_l4", 1)
        ]
    }).id('small_assembler:storage_system_l4')
    // ECO-L4可拓展计算子系统主机
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(256, 2),    //128 FE/t
            item("neoecoae:computation_casing", 4),
            item("neoecoae:computation_parallel_core_l4", 2),
            item("advanced_ae:quantum_alloy_plate", 2),
            item("appliedas:astral_processor", 16),
            out("neoecoae:computation_system_l4", 1)
        ]
    }).id('small_assembler:computation_system_l4')
    // ECO-L4可拓展合成子系统主机
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: POOL,
        tick_time: 200,   //200 tick
        parallelized: false,
        requirements: [
            power(256, 2),    //128 FE/t
            item("neoecoae:crafting_casing", 4),
            item("neoecoae:crafting_parallel_core_l4", 2),
            item("advanced_ae:quantum_alloy_plate", 2),
            item("appliedas:astral_processor", 16),
            out("neoecoae:crafting_system_l4", 1)
        ]
    }).id('small_assembler:crafting_system_l4')
})
