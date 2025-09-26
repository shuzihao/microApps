import { createRouter, createWebHistory } from 'vue-router';
import nProgress from 'nprogress';
import { loading } from '@/utils/loading';
import { Session } from '@/utils/storage';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login/index.vue'),
  },
  {
    path: '/', // :pathMatch(.*)
    name: 'Layout',
    component: () => import('../layouts/index.vue'),
    // redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('../views/index.vue'),
      },
      {
        path: 'test',
        name: 'Test',
        component: () => import('../views/test.vue'),
      },
      {
        path: 'vue/:pathMatch(.*)*',
        name: 'other',
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const userInfo = Session.get('user-info');
  // if (window.__POWERED_BY_QIANKUN__) {
  //   console.log('子应用路由触发', to, from);
  // } else {
  // console.log('主应用路由触发', to);
  // }
  nProgress.configure({ showSpinner: false });
  nProgress.start();
  if (!globalThis.existLoading && to.name === 'Login') {
    loading.show();
    globalThis.existLoading = true;
  }
  if (to.name !== 'Login' && !userInfo) next({ name: 'Login' });
  else if (to.name === 'Login' && userInfo) next({ name: 'Home' });
  else if (to.path === '/') next({ name: 'Home' });
  else next();
});

router.afterEach(() => {
  if (globalThis.existLoading) loading.hide();

  globalThis.existLoading = false;
  nProgress.done();
});

export default router;
