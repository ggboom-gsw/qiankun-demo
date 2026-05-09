import { createRouter, createWebHistory } from 'vue-router'

// 创建主应用的路由组件
const Home = () => import('../views/Home.vue')
const ReactApp = () => import('../views/ReactApp.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/react',
    name: 'ReactApp',
    component: ReactApp
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router