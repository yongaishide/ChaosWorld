MMCREvents.startup(event => {
    var api = event.getAPI()

    var builder = event
        .createMachine('mmcr_kubejs:small_assembly_factory')
        .recipePool('mmcr_kubejs:small_assembler')
        .displayNameKey('machine.mmcr_kubejs.small_assembly_factory')
        .machineBasicBlock('mmcr:basic_casing')

    builder
        .allowMultithreading()
        .factoryThreads(4)
        .allowParallelism()
        .maxParallelAmount(2147483647)

    // 二级机器：能跑一、二级配方；跑一级配方时时间 ×0.5、每 tick 耗能 ×4
    mmcrTiered(builder, api, 2)

    builder.register()
})
