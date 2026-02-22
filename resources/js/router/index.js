import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '../pages/Dashboard.vue'
import Sites from '../pages/Sites.vue'
import Containers from '../pages/Containers.vue'
import Backups from '../pages/Backups.vue'
import Settings from '../pages/Settings.vue'

const routes = [
    { path: '/', component: Dashboard },
    { path: '/sites', component: Sites },
    { path: '/containers', component: Containers },
    { path: '/backups', component: Backups },
    { path: '/settings', component: Settings },
]

export default createRouter({
    history: createWebHistory('/'),
    routes,
})
