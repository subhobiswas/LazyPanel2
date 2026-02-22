import { createApp } from 'vue'
import AppLayout from './layouts/AppLayout.vue'
import router from './router'

createApp(AppLayout)
    .use(router)
    .mount('#app')
