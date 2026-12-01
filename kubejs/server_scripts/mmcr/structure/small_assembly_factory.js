MMCREvents.server(event => {
    const api = event.getAPI()

    // 万能接口位：物品/流体的输入输出、能量输入输出，任意档位都能放
    const UNIVERSAL_PORT = api.anyOf(
        api.anyOfItemInput(),
        api.anyOfItemOutput(),
        api.anyOfFluidInput(),
        api.anyOfFluidOutput(),
        api.anyOfEnergyInput(),
        api.anyOfEnergyOutput()
    )

    event
        .createStructure('mmcr_kubejs:small_assembly_factory')
        .pattern(['AABDAA', 'XEEEEX', 'XEEEEX', 'AXXXXA'])
        .pattern(['FXXXXF', 'G HH G', 'G    G', 'FIIIIF'])
        .pattern(['FXXXXF', 'JKLLKM', 'J    M', 'FXXXXF'])
        .pattern(['FXXXXF', 'G NN G', 'G    G', 'FIIIIF'])
        .pattern(['AICIIA', 'XEEEEX', 'XEEEEX', 'AXXXXA'])
        .set('X', api.block('mmcr:basic_casing'))
        .set('A', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=block]'))
        .set('B', UNIVERSAL_PORT)
        .set('D', UNIVERSAL_PORT)
        .set('E', api.block('ae2:quartz_vibrant_glass'))
        .set('F', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=column_z]'))
        .set('G', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=column_y]'))
        .set('H', api.state('pneumaticcraft:assembly_drill[facing=north,waterlogged=false]'))
        .set('I', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=column_x]'))
        .set('J', UNIVERSAL_PORT)
        .set('K', api.state('pneumaticcraft:assembly_laser[facing=north,waterlogged=false]'))
        .set('L', api.state('pneumaticcraft:assembly_platform[waterlogged=false]'))
        .set('M', UNIVERSAL_PORT)
        .set('N', api.state('pneumaticcraft:assembly_io_unit_import[facing=north,waterlogged=false]'))
        .controller('C')
        .build()
})
