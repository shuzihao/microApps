import { createApp } from 'vue';

import ElementPlus from 'element-plus';
import './styles/index.css';
import App from './App.vue';
import routes from './router';
import startQiankun from './micro';

startQiankun();
createApp(App).use(routes).use(ElementPlus).mount('#app');
