import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { registerMicroApps, start } from 'qiankun'

registerMicroApps([
  {
    name: 'app-react',
    entry: 'http://localhost:5174',
    container: '#container',
    activeRule: '/react',
  },
])

const app = createApp(App)
app.use(router)
app.mount('#app')

// 启动qiankun
start()
