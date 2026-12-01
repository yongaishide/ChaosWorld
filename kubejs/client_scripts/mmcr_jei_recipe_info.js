// 客户端脚本：把配方需求 tags 里的标记翻译成 JEI 配方页底部的提示行。
// 支持两类标记：
//   min_coil_tier:N —— 工业高炉需要 N 阶及以上线圈
//   mmcr_tier:N     —— 配方等级（低等级机器跑不了，高等级机器会加速）
// 注意：本脚本会整体替换 MMCR「脚本侧 JEI 条目」列表，其它脚本不要再调 replaceKubeJS。
var COIL_TAG = 'min_coil_tier:'
var TIER_TAG = 'mmcr_tier:'
var COIL_KEY = 'info.mmcr_kubejs.industrial_blast_furnace.min_coil_tier'
var TIER_KEY = 'info.mmcr_kubejs.recipe_tier'
var TIER_BONUS_KEY = 'info.mmcr_kubejs.recipe_tier_bonus'
var CN_NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九']

var Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
var RecipeRegistry = Java.loadClass('cn.howxu.mmcr.api.recipe.RecipeRegistry')
var RecipeInfo = Java.loadClass('cn.howxu.mmcr.api.recipe.RecipeInformation')
var InfoRegistry = Java.loadClass('cn.howxu.mmcr.internal.client.RecipeInformationRegistry')
var InfoTarget = Java.loadClass('cn.howxu.mmcr.api.recipe.RecipeInformation$Target')
var ArrayList = Java.loadClass('java.util.ArrayList')

// 配方是进世界后才同步下来的，所以放在 tick 里等；注册成功后每 600 tick 补一次
var infoPending = true
var infoTicks = 0

function readMarks(recipe) {
    var coil = 0
    var tier = 0
    var reqs = recipe.requirements()
    for (var i = 0; i < reqs.size(); i++) {
        var tags = reqs.get(i).tags()
        for (var j = 0; j < tags.size(); j++) {
            var tag = String(tags.get(j))
            if (tag.indexOf(COIL_TAG) === 0) {
                var c = parseInt(tag.substring(COIL_TAG.length), 10)
                if (!isNaN(c) && c > coil) coil = c
            } else if (tag.indexOf(TIER_TAG) === 0) {
                var t = parseInt(tag.substring(TIER_TAG.length), 10)
                if (!isNaN(t) && t > tier) tier = t
            }
        }
    }
    return { coil: coil, tier: tier }
}

function makeEntry(recipe, key, args) {
    var list = new ArrayList()
    for (var i = 0; i < args.length; i++) list.add(args[i])
    return new RecipeInfo(InfoTarget.RECIPE, recipe.id(), key, list)
}

function rebuildRecipeInfo() {
    var recipes = RecipeRegistry.recipes()
    if (recipes.isEmpty()) return false
    var entries = new ArrayList()
    for (var i = 0; i < recipes.size(); i++) {
        var recipe = recipes.get(i)
        var marks = readMarks(recipe)

        if (marks.coil >= 2) {
            var label = marks.coil <= 9 ? CN_NUM[marks.coil - 1] : String(marks.coil)
            entries.add(makeEntry(recipe, COIL_KEY, [label]))
        }

        if (marks.tier >= 1) {
            entries.add(makeEntry(recipe, TIER_KEY, [String(marks.tier)]))
            entries.add(makeEntry(recipe, TIER_BONUS_KEY, []))
        }
    }
    InfoRegistry.replaceKubeJS(entries)
    return true
}

ClientEvents.tick(event => {
    infoTicks++
    if (infoPending) {
        if (infoTicks % 20 !== 0) return
    } else if (infoTicks % 600 !== 0) {
        return
    }
    if (Minecraft.getInstance().level == null) return
    try {
        if (rebuildRecipeInfo()) infoPending = false
    } catch (err) {
    }
})
