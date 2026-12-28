# 叙事数据库只读加载接入说明

## 当前接入方式

当前演示页 `deer_king_chapter_demo.html` 通过一个独立的延迟脚本加载叙事数据：

- 加载器：`game/data/narrative/narrative-loader.js`
- 数据：`game/data/narrative/story-database.example.json`
- 自动加载：页面解析完成后通过 `fetch` 读取同目录 JSON，并运行结构与引用校验。

## 可用接口

加载成功后，浏览器全局对象提供：

- `window.GuiciNarrative`：只读工具 API。
- `window.GuiciNarrativeData`：通过校验的数据对象。
- `guici:narrative-ready`：数据成功加载并校验后派发的自定义事件。

API：

```js
const report = window.GuiciNarrative.validate(window.GuiciNarrativeData);
console.log(report.valid, report.errors, report.summary);

window.addEventListener("guici:narrative-ready", (event) => {
  console.log(event.detail.summary);
});
```

也可以在支持 CommonJS 的 Node.js 环境中调用 `require("./game/data/narrative/narrative-loader.js")`，使用 `validate(data)` 或 `load(url, fetchImpl)`。

## 当前边界

1. 加载器只读取和校验数据，不修改 `scene`、玩家位置、任务进度、收集状态、角色显示或输入控制。
2. 现有游戏状态机仍是唯一运行时行为来源；第一章原有七阶段逻辑不由 JSON 接管。
3. 数据加载失败只输出错误信息，不阻断游戏启动。
4. 当前接入是静态网页方式，要求通过 HTTP(S) 访问；直接以 `file://` 打开时，浏览器可能限制 JSON fetch。
5. `story-database.example.json` 当前仍是示例数据文件名。正式化前需完成数据审阅，再决定是否改为正式数据文件。

## 验收重点

- JSON 可以加载并通过校验。
- ID 唯一、跨实体引用有效。
- 第一章保持七个独立阶段。
- 三枚碎片集齐后事件指向小鹿阶段。
- 小鹿阶段门槛为第 5 阶段，鹿王为第 6 阶段。
- 第一章完成仍要求返回现实并点亮壁画。
- 加载器不参与或改变现有关卡状态机。
