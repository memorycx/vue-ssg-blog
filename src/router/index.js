import HomePage from '../pages/HomePage.vue'
import ProjectsPage from '../pages/ProjectsPage.vue'
import WritingPage from '../pages/WritingPage.vue'
import ArticlePage from '../pages/ArticlePage.vue'
import ReadingPage from '../pages/ReadingPage.vue'
import FinancePage from '../pages/FinancePage.vue'
import AboutPage from '../pages/AboutPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

export const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/projects', name: 'projects', component: ProjectsPage },
  { path: '/writing', name: 'writing', component: WritingPage },
  { path: '/reading', name: 'reading', component: ReadingPage },
  { path: '/finance', name: 'finance', component: FinancePage },
  { path: '/about', name: 'about', component: AboutPage },
  // 用参数路由而不是逐篇文章写死路径：
  // 直接访问被浏览器编码后的中文 URL 时，Vue Router 会把参数解码后再匹配。
  { path: '/writing/:year/:slug', name: 'article', component: ArticlePage, props: true },
  { path: '/404', name: 'not-found-static', component: NotFoundPage },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
]
