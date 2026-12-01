MMCREvents.startup(event => {
    var api = event.getAPI()

    var builder = event
        .createMachine('mmcr_kubejs:small_assembler')
        .recipePool('mmcr_kubejs:small_assembler')
        .displayNameKey('machine.mmcr_kubejs.small_assembler')
        .machineBasicBlock('immersiveengineering:sheetmetal_steel')

    // 一级机器：只能跑一级配方
    mmcrTiered(builder, api, 1)

    builder.register()
})
