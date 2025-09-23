import { createApp } from 'vue';

import ElementPlus from 'element-plus';
import './styles/app.css';
import App from './App.vue';
import routes from './router';

createApp(App).use(routes).use(ElementPlus).mount('#app');
