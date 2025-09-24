import axios from 'axios';
import { ElLoading, ElNotification } from 'element-plus';
import router from '@/router/index';
import { Session } from '@/utils/storage';

window.requests = [];
window.tokenRefreshing = false;
const pendingMap = new Map();
const loadingInstance = {
  target: null,
  count: 0,
};

let baseURL = 'getCurrentDomain';

export const setBaseUrl = (url) => {
  baseURL = url;
};

/*
 * 根据运行环境获取基础请求URL
 */
export const getUrl = () => {
  return baseURL == 'getCurrentDomain'
    ? window.location.protocol + '//' + window.location.host
    : baseURL;
};

/*
 * 根据运行环境获取基础请求URL的端口
 */
export const getUrlPort = () => {
  const url = getUrl();
  return new URL(url).port;
};

/*
 * 创建Axios
 * 默认开启`reductDataFormat(简洁响应)`,返回类型为`ApiPromise`
 * 关闭`reductDataFormat`,返回类型则为`AxiosPromise`
 */
function createAxios(baseURL, axiosConfig, options = {}, loading = {}, headers = {}) {
  const userInfo = Session.get('user-info') || {};
  const Axios = axios.create({
    // baseURL: getUrl(),
    baseURL,
    timeout: 1000 * 60,
    headers: {
      'think-lang': 'zh-cn',
      server: true,
      ...headers,
    },
    responseType: 'json',
  });

  options = Object.assign(
    {
      authenticationScheme: 'Bearer',
      CancelDuplicateRequest: true, // 是否开启取消重复请求, 默认为 true
      loading: false, // 是否开启loading层效果, 默认为false
      reductDataFormat: true, // 是否开启简洁的数据结构响应, 默认为true
      showErrorMessage: true, // 是否开启接口错误信息展示,默认为true
      showCodeMessage: true, // 是否开启code不为1时的信息提示, 默认为true
      showSuccessMessage: false, // 是否开启code为1时的信息提示, 默认为false
      anotherToken: '', // 当前请求使用另外的用户token
    },
    options
  );

  // 请求拦截
  Axios.interceptors.request.use(
    (config) => {
      removePending(config);
      options.CancelDuplicateRequest && addPending(config);
      // 创建loading实例
      if (options.loading) {
        loadingInstance.count++;
        if (loadingInstance.count === 1) {
          loadingInstance.target = ElLoading.service(loading);
        }
      }
      // 自动携带token
      const userToken = options.anotherToken || userInfo.token;
      if (userToken) config.headers.Authorization = `${options.authenticationScheme} ${userToken}`;
      if (userToken) config.headers.Token = `${options.authenticationScheme} ${userToken}`;
      // 时间戳
      const timestamp = new Date().getTime();
      if (config.params) {
        config.params.timestamp = timestamp;
      } else {
        config.params = {
          timestamp: timestamp,
        };
      }
      // console.log(config, userToken, axiosConfig, '接口配置')
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截
  Axios.interceptors.response.use(
    (response) => {
      removePending(response.config);
      options.loading && closeLoading(options); // 关闭loading
      if (response.config.responseType == 'json') {
        if (response.data && response.data.code !== 200 && response.data.code !== 0) {
          if (options.showCodeMessage) {
            if (response.data.code == 99990403 || response.data.code == 99990408) {
              const isTokenTimeout = globalThis.tokenTimeout;
              if (!isTokenTimeout) {
                ElNotification({
                  type: 'error',
                  message: '登录信息已过期,请重新登录!',
                });
                globalThis.tokenTimeout = true;
                router.push('/');
              }
            } else {
              ElNotification({
                type: 'error',
                message: response.data.message || response.data.msg,
              });
            }
          }
          // 自动跳转到路由name或path，仅限server端返回302的情况
          if (response.data.code == 302) {
            // userInfo.removeToken();
            if (response.data.data.routeName) {
              router.push({ name: response.data.data.routeName });
            } else if (response.data.data.routePath) {
              router.push({ path: response.data.data.routePath });
            }
          }
          // code不等于1, 页面then内的具体逻辑就不执行了
          return Promise.reject(response.data);
        } else if (
          options.showSuccessMessage &&
          response.data &&
          (response.data.code == 200 || response.data.code === 0)
        ) {
          ElNotification({
            message: response.data.data ? response.data.data : '操作成功',
            type: 'success',
          });
        }
      }

      return options.reductDataFormat ? response.data : response;
    },
    (error) => {
      error.config && removePending(error.config);
      options.loading && closeLoading(options); // 关闭loading
      options.showErrorMessage && httpErrorStatusHandle(error); // 处理错误状态码
      return Promise.reject(error); // 错误继续返回给到具体页面
    }
  );
  return options.reductDataFormat ? to(Axios(axiosConfig)) : to(Axios(axiosConfig));
  // return Axios;
}

export default createAxios;

/**
 * 处理异常
 * @param {*} error
 */
function httpErrorStatusHandle(error) {
  // 处理被取消的请求
  if (axios.isCancel(error)) return console.error('因为请求重复被自动取消：') + error.message;
  let message = '';
  if (error && error.response) {
    switch (error.response.status) {
      case 302:
        message = '接口重定向了！';
        break;
      case 400:
        message = '参数不正确！';
        break;
      case 401:
        message = '您没有权限操作！';
        break;
      case 403:
        message = '您没有权限操作！';
        break;
      case 404:
        message = '请求地址出错:' + error.response.config.url;
        break;
      case 408:
        message = '请求超时！';
        break;
      case 409:
        message = '系统已存在相同数据！';
        break;
      case 500:
        message = '服务器内部错误！';
        break;
      case 501:
        message = '服务未实现！';
        break;
      case 502:
        message = '网关错误！';
        break;
      case 503:
        message = '服务不可用！';
        break;
      case 504:
        message = '服务暂时无法访问，请稍后再试！';
        break;
      case 505:
        message = 'HTTP版本不受支持！';
        break;
      default:
        message = '异常问题，请联系网站管理员！';
        break;
    }
  }
  if (error.message.includes('timeout')) message = '网络请求超时！';
  if (error.message.includes('Network'))
    message = window.navigator.onLine ? '服务端异常！' : '您断网了！';

  ElNotification({
    type: 'error',
    message,
  });
}

/**
 * 关闭Loading层实例
 */
function closeLoading(options) {
  if (options.loading && loadingInstance.count > 0) loadingInstance.count--;
  if (loadingInstance.count === 0) {
    loadingInstance.target.close();
    loadingInstance.target = null;
  }
}

/**
 * 储存每个请求的唯一cancel回调, 以此为标识
 */
function addPending(config) {
  const pendingKey = getPendingKey(config);
  config.cancelToken =
    config.cancelToken ||
    new axios.CancelToken((cancel) => {
      if (!pendingMap.has(pendingKey)) {
        pendingMap.set(pendingKey, cancel);
      }
    });
}

/**
 * 删除重复的请求
 */
function removePending(config) {
  const pendingKey = getPendingKey(config);
  if (pendingMap.has(pendingKey)) {
    const cancelToken = pendingMap.get(pendingKey);
    cancelToken(pendingKey);
    pendingMap.delete(pendingKey);
  }
}

/**
 * 生成每个请求的唯一key
 */
function getPendingKey(config) {
  let { data } = config;
  const { url, method, params, headers } = config;
  if (typeof data === 'string') data = JSON.parse(data); // response里面返回的config.data是个字符串对象
  return [
    url,
    method,
    headers && headers.batoken ? headers.batoken : '',
    headers && headers['hy-user-token'] ? headers['hy-user-token'] : '',
    JSON.stringify(params),
    JSON.stringify(data),
  ].join('&');
}

/**
 * 根据请求方法组装请求数据/参数
 */
export function requestPayload(method, data) {
  if (method == 'GET') {
    return {
      params: data,
    };
  } else if (method == 'POST') {
    return {
      data: data,
    };
  }
}

export function to(promise) {
  return promise
    .then((data) => {
      return [null, data];
    })
    .catch((err) => [err, undefined]);
}
