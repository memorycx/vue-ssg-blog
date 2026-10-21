import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import content from './generated/content.json'
import { routes } from './router'
import './styles/reset.css'
import './styles/main.css'

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 24 }
    return { top: 0 }
  },
})

// vite-ssg 在构建时通过这个导出拿到需要预渲染的动态路由。
export function includedRoutes(paths) {
  const staticPaths = paths.filter(path => !path.includes(':'))
  return [...staticPaths, ...content.articles.map(article => article.path)]
}
