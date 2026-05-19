import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useCssModule } from 'vue'
import './assets/reset.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

useCssModule('classes')
app.use(createPinia())
app.use(router)

app.mount('#app')

