# StLloyd · 可视化知识库

解压后直接打开根目录的 `index.html`。站点使用 HTML、CSS、JavaScript 和 SVG，无需安装依赖或运行构建命令。独立预览版只供浏览，维护时以这里的多文件项目为准。

## 部署

1. 在 [GitHub](https://github.com/new) 新建或打开 `adventureofstlloyd.github.io`。若已有主页，先比较差异并合并。使用免费账户时选择 Public，确认所有内容适合公开。
2. 将解压后的文件和子目录一起提交到 main。确保仓库根目录能直接看到 index.html、catalog.js、assets、courses 和 urban。
3. 在 Settings → Pages → Build and deployment 选择 Deploy from a branch，指定 main 和 / (root)，保存。
4. 部署完成后，点 Visit site，检查首页和两个作品。后续提交到同一分支会自动重新部署。[官方说明](https://docs.github.com/zh/pages/quickstart)

## 添加一个作品

1. 给它一个稳定、独立的小写英文路径，例如 `courses/os/scheduling/index.html`，将图片和脚本放在同一项目文件夹内，用相对路径引用。不要把尚未打算公开的源文件放入仓库。
2. 在 `catalog.js` 的 projects 数组中加入一条记录。首页按登记顺序排列，统计数量、搜索、网格和列表共用这份数据。只有 keywords 和 cover 可以省略。
3. 双击首页，确认分区、搜索、打开和返回。安装了 Node.js 18+ 时可在项目根目录运行 `node tools/check.mjs`，它会检查必填字段、重复路径、大小写、文件是否存在和搜索逻辑。
4. 把作品文件与目录改动一起提交。原有页面更新时尽量沿用原路径，避免旧书签失效。

```js
{
  section: "courses",
  subject: "操作系统",
  type: "交互实验",
  title: "CPU 调度实验",
  summary: "改变时间片长度，比较各进程的等待时间。",
  keywords: "调度 轮转 RR",
  href: "courses/os/scheduling/index.html"
},
```

- 新分区在 catalog.js 顶部的 sections 中添加，例如 `reading: "阅读"`。用小写英文作为键，保留 all 给全站搜索。手机上会自动换行。
- 封面建议使用宽高比约 2.5 的 SVG 或 WebP，将主体放在中间并避开左上角。缺少封面时会显示学科名称。
- MOS 电路实验室和数字集成电路讲义已有注释模板。把文件分别放到 `courses/analog/mos/index.html` 和 `courses/digital/notes/index.html` 后，去掉对应条目前面的双斜线。
- 相关课件和插图若无公开许可，建议只发布自己编写的实验。

## 维护地图

| 文件 | 职责 |
| --- | --- |
| index.html | 标题、站点资料、导航容器和项目模板 |
| catalog.js | 分区、作品元数据、展示顺序 |
| assets/app.js | 搜索、筛选、视图、地址栏状态和键盘操作 |
| assets/style.css | 全局颜色变量、布局、响应式样式、减少动态效果 |
| assets/terrain.svg | 原创虚构等高线与交通线路装饰，无实际地理含义 |
| courses 与 urban | 各自独立的项目，样式与脚本不会影响首页 |
| tools/check.mjs | 发布前可选检查，不参与网站运行 |

## 交互与复测

- 按 / 搜索，Esc 清除。支持空格分隔的多个关键词。切换分区时会清空搜索，按浏览器返回键可恢复原筛选条件。视图偏好仅保存在本机浏览器，禁用本地存储后仍可切换。
- 修改布局后，检查 320、390、768、1024、1440 像素宽度及横屏。检查长标题、无封面、空栏目、键盘焦点与搜索无结果的状态。
- 月見台駅的实时模型需要 WebGL 2。小屏设备会降低阴影和标识纹理的分辨率，无法获得图形上下文时可阅读静态示意图和七个视角的说明。
- 设计参考 [终末地官网](https://endfield.hypergryph.com/) 的干员与世界观页面，以及 [非官方设计观察](https://icaruszezen.github.io/endfield-ui/design/surfaces/website/)。站点使用自行绘制的图形和系统字体。

