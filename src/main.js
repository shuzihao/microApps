import { createApp } from 'vue';

import ElementPlus from 'element-plus';
import './styles/app.css';
import App from './App.vue';
import routes from './router';
import axios from 'axios';
import mitt from 'mitt';
import pinia from './stores/index.js';

const app = createApp(App);

const configFilePath = `${import.meta.env.BASE_URL}config/config.json`;

axios
  .get(configFilePath)
  .then(({ data }) => {
    globalThis.$config = data;
    // 将配置提供给整个应用
    app.provide('appConfig', data);
    app.config.globalProperties.$config = data;
  })
  .finally(mountApp);

function mountApp() {
  app.config.globalProperties.eventBus = mitt();
  app.use(routes).use(ElementPlus).use(pinia).mount('#app');
}
