import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import ControlPanel from '../views/ControlPanel.vue'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/control', name: 'Control', component: ControlPanel },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
