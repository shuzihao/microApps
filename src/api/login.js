import createAxios from '@/utils/axios';

const baseUrl = globalThis.$config.api.businessApi + '/api';
/**
 * 检查是否已经登录
 * @param {Object} data 数据体
 * @param {String} data.terminalType 终端类型,0-web;1-app
 * @param {String} data.userName 用户名
 * @param {String} data.password 密码
 * @returns
 */
export function checkLoginStatus(data) {
  return createAxios(baseUrl, {
    url: '/sys/isLogin',
    data,
    method: 'POST',
  });
}

/**
 * 用户登录
 * @param {Object} data 数据体
 * @param {String} data.userName 用户名
 * @param {String} data.password 密码
 * @param {String} data.grantType 终端类型,0-web;1-app
 * @returns
 */
export function login(data) {
  return createAxios(baseUrl, {
    url: '/sys/login',
    data,
    method: 'post',
  });
}

// 退出登录
export function logout() {
  return createAxios(baseUrl, {
    url: '/sys/logout',
    method: 'POST',
  });
}

/**
 * 获取用户个人信息
 * @param {String} anotherToken token
 */
export function getUserInfo(anotherToken) {
  return createAxios(
    baseUrl,
    {
      url: '/sys/user/info',
      method: 'POST',
    },
    { anotherToken }
  );
}
