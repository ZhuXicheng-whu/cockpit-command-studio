# 车载控制命令工作台

面向座舱能力展示，将“车辆运行状态＋具体控制命令”做成电脑和手机都可使用的网页。选择部件、目标和参数后生成自然语言命令与结构化工具调用，不需要使用Excel。

## 已完成

- 26类部件与功能，89个可选动作配置（含1个待适配的座椅旋转候选）；覆盖83种现有抽象工具名称。
- 4座、5座、6座仿真配置和7种常用工况。挡位、车速、驻车制动、泊车控制可独立设置。
- 选择目标并修改距离、角度、开度、档位、温度、开关等参数。
- 单动作或最多12步顺序组合；支持上移、下移、删除、复制自然语言、复制JSON和下载JSON。
- 5502条已有状态与命令示例，支持部件筛选、搜索、分页和原样载入动作列表。载入后表单用于添加新动作，不会自动修改列表内的示例。
- 响应式页面，无后端，无运行时外部依赖；已准备GitHub仓库结构和Vercel配置。

## 本地运行

安装Node.js 22或更新版本后，在项目目录执行：

```text
npm run dev
```

打开 `http://127.0.0.1:5173/`。Windows也可双击 `启动网页.cmd`。不要直接双击 `dist/index.html`，浏览器会限制本地JSON读取。

检查和构建：

```text
npm test
npm run build
```

没有第三方运行依赖，不需要先下载前端框架。`build`执行逻辑测试和静态文件核对，发布目录是已经纳入仓库的 `dist`。

## JSON配置

| 文件 | 用途 |
| --- | --- |
| `dist/config/modules.json` | 部件分类、动作概述 |
| `dist/config/actions.json` | 工具名、参数模板、字段类型、目标资源、候选标记 |
| `dist/config/vehicle-profiles.json` | 仿真座位布局和可用座位ID |
| `dist/config/states.json` | 常用工况及明确的制动、泊车状态 |
| `dist/data/examples.json` | 示例ID、原始状态、自然语言命令及完整工具调用 |
| `dist/data/summary.json` | 页面数量汇总 |
| `docs/来源与检查记录.json` | 数据来源摘要、校验结果和文件指纹 |

动作配置中，`tool`为接口名称，`defaults`为参数模板，`targetField`指定目标字段，`fields`描述页面可编辑参数。下拉框从配置生成；新增参数分支时，应同时扩展字段配置和命令描述逻辑。

## 输出格式

`context`保存车辆状态及仿真配置，`tool_call`保存工具调用，`command_text`保存自然语言描述，`capability_status`标记抽象能力或候选能力。只有一条动作时直接导出该工具；多条普通动作时生成：

```json
{
  "tool": "action_plan.execute",
  "arguments": {
    "actions": [
      {"tool": "seat.set_heating", "arguments": {"seat_id": "seat.r1l", "level": {"kind": "absolute", "value": 2}}},
      {"tool": "window.set_opening", "arguments": {"window_id": "window.r1r", "opening": {"kind": "absolute", "value": 30}}}
    ]
  }
}
```

顺序表示编排次序，未实现执行器、执行反馈、动作时长或效果仿真。预设场景单独生成，避免组合工具嵌套。

## GitHub与Vercel发布

1. 在自己的GitHub账号中新建仓库，例如 `cockpit-command-studio`。建议先设为私有。将本目录内容上传到仓库根目录，使 `package.json`、`vercel.json`、`dist`同级。网页演示所用JSON会随站点提供下载，发布前确认其展示范围。
2. 登录Vercel，在新增项目中连接GitHub并导入该仓库。仓库访问授权和账号登录需要账号持有人完成。
3. 检查设置：Framework为Other；Build Command为 `npm run build`；Output Directory为 `dist`；Root Directory为仓库根目录。无需环境变量、车辆密钥或API Key。
4. 部署后，用实际网址检查电脑和手机上的生成、复制、下载、示例库。仓库或部署配置完成后，更新续接说明中的链接。

`vercel.json`已经指定构建命令和发布目录。相关配置依据：[Vercel配置文档](https://vercel.com/docs/project-configuration/vercel-json)、[Git集成文档](https://vercel.com/docs/git)。

## 方法和使用边界

已有工具定义 → 整理部件、目标、参数 → JSON驱动页面 → 生成具体调用 → 通过参数检查和浏览器交互检查。示例库沿用已有5502条状态与命令记录，没有通过背景字段变化扩充记录。

这些记录用于命令展示，不是新增安全标注训练集。原有2394条标注数据及既有测试集仍保留在原项目中，本项目没有修改其标签或划分。“指定规则未触发”不能据此理解为全局安全或允许执行。

4/5/6座都是仿真布局，已有工具也不代表目标车型已适配。机械轴方向为仿真约定；座椅旋转未进入原始轴定义，必须主动启用，导出时带候选标记。页面检查基本参数范围、配置内座位、JSON对象类型和状态一致性；复杂场景JSON不是完整语义验证，所有参数仍需目标接口复核。历史重放、合成测试和参数Schema通过都不等于实车安全验证。

## 接下来做什么

先完成GitHub上传和Vercel发布，供老师及合作方查看。随后确认目标车型的部件数量、可控轴、参数单位、接口与资源ID、联动座位、状态来源及未知处理；补齐需要展示的参数分支和多步执行反馈。进入训练前另行确认基座模型、硬件及任务标签，并继续处理原项目待复核规则与人工抽检记录。
