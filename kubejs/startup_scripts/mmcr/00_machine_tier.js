// ===================== 机器分级系统 =====================
// 机器等级：注册机器时调用 mmcrTiered(builder, api, 等级)
// 配方等级：配方任意一条需求写 tags: ['mmcr_tier:N']，不写默认 1 级
// 规则：
//   · 机器只能运行 等级 <= 自身等级 的配方，否则配方被拦下并在控制器上提示
//   · 运行低 N 级的配方时（N = 机器等级 - 配方等级）
//     时间 ×0.5^N、每 tick 耗能 ×4^N
// 只有调用过 mmcrTiered 的机器受这套规则影响。
// 本文件必须比使用它的机器脚本先加载（文件名以 00_ 开头）。

var MMCR_TIER_TAG = 'mmcr_tier:'
var MMCR_CN_NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九']
var MMCR_TIER_ENERGY = Java.loadClass('cn.howxu.mmcr.api.recipe.requirement.EnergyRequirement')
var MMCR_TIER_LIST = Java.loadClass('java.util.ArrayList')

// 首次调用 mmcrTiered 时初始化（需要 api 才能拿屏幕文字用的 id 和 scope）
var MMCR_TIER_HINT = null
var MMCR_TIER_SCOPE = null

// 每台机器上次显示的提示要求几级（0 = 没显示）
var MMCR_TIER_STATE = {}

// 读配方自己声明的等级：所有需求 tags 里 mmcr_tier:N 的最大值
var mmcrRecipeTier = function (ctx) {
    var reqs = ctx.requirements()
    var tier = 1
    for (var i = 0; i < reqs.size(); i++) {
        var tags = reqs.get(i).tags()
        for (var j = 0; j < tags.size(); j++) {
            var tag = String(tags.get(j))
            if (tag.indexOf(MMCR_TIER_TAG) !== 0) continue
            var value = parseInt(tag.substring(MMCR_TIER_TAG.length), 10)
            if (!isNaN(value) && value > tier) tier = value
        }
    }
    return tier
}

// 按倍率重建能量需求；配方里没有能量需求就返回 null（调用方保持原样）
var mmcrScaleEnergy = function (reqs, factor) {
    var out = new MMCR_TIER_LIST()
    var scaled = false
    for (var i = 0; i < reqs.size(); i++) {
        var req = reqs.get(i)
        var fe = null
        try {
            fe = req.fePerTick()
        } catch (err) {
            fe = null
        }
        if (fe === null || fe === undefined) {
            out.add(req)
            continue
        }
        var next = Math.round(fe * factor)
        if (next <= 0) {
            out.add(req)
            continue
        }
        out.add(new MMCR_TIER_ENERGY(req.io(), next, req.tags()))
        scaled = true
    }
    return scaled ? out : null
}

var mmcrTierKey = function (machine) {
    var pos = machine.controllerPos()
    return machine.machineId().toString() + '@' + pos.getX() + ',' + pos.getY() + ',' + pos.getZ()
}

var mmcrTierShowHint = function (machine, key, required) {
    if (MMCR_TIER_STATE[key] === required) return
    MMCR_TIER_STATE[key] = required
    var idx = Math.max(1, Math.min(9, required)) - 1
    try {
        machine.screenText().remove(MMCR_TIER_SCOPE.CONTROLLER, MMCR_TIER_HINT)
        machine.screenText().append(MMCR_TIER_SCOPE.CONTROLLER, MMCR_TIER_HINT,
            Text.string('配方需要' + MMCR_CN_NUM[idx] + '级机器'))
    } catch (err) { }
}

var mmcrTierClearHint = function (machine, key) {
    if (MMCR_TIER_STATE[key] === 0) return
    MMCR_TIER_STATE[key] = 0
    try {
        machine.screenText().remove(MMCR_TIER_SCOPE.CONTROLLER, MMCR_TIER_HINT)
    } catch (err) { }
}

// 给机器挂上等级规则、控制器说明；builder 已创建但还没 register 时调用
var mmcrTiered = function (builder, api, machineTier) {
    if (MMCR_TIER_HINT === null) {
        MMCR_TIER_HINT = api.id('mmcr_kubejs:machine_tier_hint')
        MMCR_TIER_SCOPE = api.screenScope()
    }

    builder.controllerTooltip('tooltip.mmcr_kubejs.machine_tier_' + machineTier)
    builder.controllerTooltip('tooltip.mmcr_kubejs.machine_tier_rule')

    builder.recipeBehavior(function (b) {
        b.beforeStart(function (ctx) {
            var machine = ctx.machineContext()
            var key = mmcrTierKey(machine)
            var recipeTier = mmcrRecipeTier(ctx)

            // 等级不够：拦下配方，控制器上提示需要几级机器
            if (recipeTier > machineTier) {
                mmcrTierShowHint(machine, key, recipeTier)
                ctx.cancel()
                return
            }

            mmcrTierClearHint(machine, key)

            var steps = machineTier - recipeTier
            if (steps <= 0) return

            // 低阶配方加速：时间 ×0.5^N，每 tick 耗能 ×4^N
            ctx.setDuration(Math.max(1, Math.round(ctx.duration() * Math.pow(0.5, steps))))
            var scaled = mmcrScaleEnergy(ctx.requirements(), Math.pow(4, steps))
            if (scaled !== null) ctx.setRequirements(scaled)
        })
    })

    return builder
}
