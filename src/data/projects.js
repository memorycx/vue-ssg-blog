// cover: 真实截图放在 public/images/ 下，例如 '/images/finview.png'
// links: [{ label: '代码', href: 'https://...' }, { label: '演示', href: 'https://...' }]
export const projects = [
  {
    id: 'finview',
    index: 'P/01',
    name: '蓝序 FinView',
    year: '2026',
    role: '个人项目',
    summary: '把基金定投、现金流水、资产配置和储蓄计划放在同一套数据模型里的个人投资看板。',
    background: '想回答几个具体问题：现在到底有多少钱、每个月的钱花到哪里去了、离存钱目标还有多远、资产都分布在哪些桶里。',
    implementation: '后端使用 Spring Boot 3.3.5，前端使用 Vue 3.5 + Vite；每天生成资产序列，按真实交易日推进定投，抓取净值并在看板上汇总。',
    stack: ['Java 17', 'Spring Boot', 'Vue 3', 'Vite', 'MySQL'],
    links: [
      {label: '代码', href: 'https://github.com/memorycx/FinView'}
    ],
    cover: '',
    featured: true,
  },
  {
    id: 'reports',
    index: 'P/02',
    name: 'ViliLink',
    year: '—',
    role: '个人项目',
    summary: '从即时通讯群消息里批量生成报表，并把异常数据和峰值流量接住。',
    background: '报表数据来自约定格式的群消息。人工整理容易出错，异常数据也需要一个可以回看和处理的入口。',
    implementation: '用 Python 处理数据流和报表生成，接入 NapCat；异常数据缓存到本地，人工在 UI 里处理后再流回流程；峰值时进入缓冲队列。',
    stack: ['Python', 'NapCat', '桌面 UI'],
    links: [
      {label: '代码', href: 'https://github.com/memorycx/ViliLink'}
    ],
    cover: '',
    featured: true,
  },
  {
    id: 'blog',
    index: 'P/03',
    name: '个人博客',
    year: '2026',
    role: '本站',
    summary: '一个安静的个人主页，用来放文章、书单和项目。',
    background: '需要一个对外展示的主入口，让想了解我的人有迹可循；同时希望写作和站点代码分开管理。',
    implementation: 'Vue 3 + Vite + vite-ssg 预渲染；文章通过 Git submodule 从独立 Markdown 仓库接入；Cloudflare Pages 部署。',
    stack: ['Vue 3', 'Vite', 'vite-ssg', 'Markdown'],
    links: [
      {label: '代码', href: 'https://github.com/memorycx/vue-ssg-blog'},
      {label: '演示', href: 'https://vue-ssg-blog.vercel.app/'}
    ],
    cover: '',
    featured: true,
  },
]
