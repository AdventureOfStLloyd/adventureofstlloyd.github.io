const sections = { courses: "专业课程", urban: "城市空间管理", other: "其他" };

// 每个项目一条记录。分区可选 courses（专业课程）、urban（城市空间管理）、other（其他）。
// 不设置 cover 时会自动生成文字封面。href 相对主页填写，注意大小写。
const projects = [
  {
    section: "courses", subject: "操作系统", type: "交互实验",
    title: "Fork Lab · 进程实验室",
    summary: "逐步执行 fork()，观察进程树如何分叉，试着改变调度顺序。",
    keywords: "OS 进程管理 并发 互斥 死锁 exec wait",
    href: "courses/os/fork/index.html", cover: "assets/fork.svg"
  },
  {
    section: "courses", subject: "人工智能", type: "精读导引",
    title: "Scaling Law · 十篇论文精读导引",
    summary: "从训练计算量到任务表现，逐篇拆解十篇缩放定律论文的动机、实验与图表。",
    keywords: "Scaling Law 缩放定律 大语言模型 LLM 预训练 DeepSeek Chinchilla 计算量 论文精读 读书报告",
    href: "courses/ai/scaling-law/index.html", cover: "assets/scaling-law.svg"
  },
  {
    section: "urban", subject: "站城一体化", type: "3D 模型",
    title: "月見台駅 · 站城一体模型",
    summary: "切换分层透视，从站台、站厅到街区，观察车站如何连接城市。",
    keywords: "月见台站 轨道交通 TOD 换乘 城市设计 Tsukimidai WebGL",
    href: "urban/tsukimidai/index.html", cover: "assets/station.svg"
  },
  {
    section: "courses", subject: "数字集成电路", type: "交互讲义",
    title: "数字集成电路设计",
    summary: "从 CMOS 反相器出发，复习逻辑门、时序与存储电路。",
    keywords: "数电 数字集成电路复习",
    href: "courses/digital/notes/index.html", cover: "courses/digital/notes/cover.svg"
  },
  {
    section: "courses", subject: "模拟集成电路", type: "分章讲义",
    title: "Razavi · 模拟集成电路设计",
    summary: "按章节复习第 1–10 章，配合习题与 MOS 管电压实验观察工作点。",
    keywords: "模拟集成电路复习 CMOS 模电",
    href: "courses/analog/notes/index.html", cover: "courses/analog/notes/cover.svg"
  },
  {
    section: "courses", subject: "计算机组成原理", type: "交互实验",
    title: "MIPS · 处理器可视化",
    summary: "追踪指令经过的数据通路，切换到 EGo1 实验台观察五级流水线与转发。",
    keywords: "CPU 体系结构 冒险 译码",
    href: "courses/architecture/mips/index.html", cover: "courses/architecture/mips/cover.svg"
  },
];
