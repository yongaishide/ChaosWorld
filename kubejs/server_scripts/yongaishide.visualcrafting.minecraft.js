ServerEvents.recipes(event => {
  event.shaped(
    Item.of('minecraft:beacon'),
    [
      'AAA',
      'ABA',
      'CCC'
    ],
    {
      A: 'thaumaturge:warded_glass',
      B: 'minecraft:nether_star',
      C: 'neovitae:bloodstone_brick'
    }
  );//添加有序合成"信标"配方
});
