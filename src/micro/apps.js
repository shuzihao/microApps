import { Session } from '@/utils/storage';

const getUser = () => {
  return {
    ...Session.get('user-info'),
  };
};

/**
 * name: 微应用名称 - 具有唯一性
 * entry: 微应用入口 - 通过该地址加载微应用
 * container: 微应用挂载节点 - 微应用加载完成后将挂载在该节点上
 * activeRule: 微应用触发的路由规则 - 触发路由规则后将加载该微应用
 */
const apps = [
  {
    name: 'vue3-vite-app',
    entry: '//localhost:7101',
    container: '#frame',
    activeRule: '/vue',
    props: {
      routerBase: '/vue',
      userInfo: getUser(),
    },
  },
  // {
  //   name: 'police-app',
  //   entry: 'https://localhost:8002',
  //   container: '#frame',
  //   activeRule: '/police',
  //   props: {
  //     userInfo: getUser(),
  //   },
  // },
];

export default apps;
