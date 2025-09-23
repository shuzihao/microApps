import { cloneDeep } from 'lodash-es';

/**
 * 加载网络css文件
 * @param url css资源url
 */
export function loadCss(url, loadSuccess, loadError) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = url;
  link.crossOrigin = 'anonymous';
  document.getElementsByTagName('head')[0].appendChild(link);
  link.onload = loadSuccess;
  link.onerror = loadError;
}

/**
 * 加载网络js文件
 * @param url js资源url
 */
export function loadJs(url, loadSuccess, loadError) {
  const link = document.createElement('script');
  link.type = 'text/javascript';
  link.src = url;
  document.body.appendChild(link);
  link.onload = loadSuccess;
  link.onerror = loadError;
}

/**
 * 是否是外部链接
 * @param path
 */
export function isExternal(path) {
  return /^(https?|ftp|mailto|tel):/.test(path);
}

/**
 * 防抖
 * @param fn 执行函数
 * @param ms 间隔毫秒数
 */
export const debounce = (fn, ms) => {
  return (...args) => {
    if (window.lazy) {
      clearTimeout(window.lazy);
    }
    window.lazy = setTimeout(() => {
      fn(...args);
    }, ms);
  };
};

/**
 * 将数据构建为ElTree的data {label:'', children: []}
 * @param data
 */
export const buildJsonToElTreeData = (data) => {
  if (typeof data == 'object') {
    const childrens = [];
    for (const key in data) {
      childrens.push({
        label: key + ': ' + data[key],
        children: buildJsonToElTreeData(data[key]),
      });
    }
    return childrens;
  } else {
    return [];
  }
};

/**
 * 是否为手机设备
 */
export const isMobile = () => {
  return !!navigator.userAgent.match(
    /android|webos|ip(hone|ad|od)|opera (mini|mobi|tablet)|iemobile|windows.+(phone|touch)|mobile|fennec|kindle (Fire)|Silk|maemo|blackberry|playbook|bb10\; (touch|kbd)|Symbian(OS)|Ubuntu Touch/i
  );
};

/**
 * 从一个文件路径中获取文件名
 * @param path 文件路径
 */
export const getFileNameFromPath = (path) => {
  const paths = path.split('/');
  return paths[paths.length - 1];
};

/**
 * 格式化日期
 * @param {Date} date 日期
 * @param {*} formatter 模板参数
 * @param {Boolean} isPad 不足位数是否填0
 */
export const DateFormat = (date, formatter = 'yyyy-MM-dd HH:mm:ss', isPad = true) => {
  if (typeof date === 'string' || typeof date === 'number') {
    date = new Date(date);
  }
  formatter = _formatNormalize(formatter);
  function _pad(value, length) {
    if (isPad) {
      return (value + '').padStart(length, '0');
    } else {
      return value.toString();
    }
  }
  const dateInfo = {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: date.getHours(),
    minute: date.getMinutes(),
    second: date.getSeconds(),
    millisecond: date.getMilliseconds(),
  };
  dateInfo.yyyy = _pad(dateInfo.year, 4);
  dateInfo.MM = _pad(dateInfo.month, 2);
  dateInfo.dd = _pad(dateInfo.day, 2);
  dateInfo.HH = _pad(dateInfo.hour, 2);
  dateInfo.mm = _pad(dateInfo.minute, 2);
  dateInfo.ss = _pad(dateInfo.second, 2);
  return formatter(dateInfo);
};
export function getLastMonthDateTime() {
  // 获取当前时间
  const now = new Date();
  // 获取当前年份和月份
  const year = now.getFullYear();
  const month = now.getMonth(); // 注意：月份是从0开始的，0表示1月，11表示12月

  // 获取上个月的年份和月份
  let lastYear = year;
  let lastMonth = month - 1;

  // 如果当前是1月，则上个月是去年的12月
  if (lastMonth < 0) {
    lastYear -= 1;
    lastMonth = 11; // 11表示12月
  }
  // 构造上个月的时间节点，保留当前的时分秒
  const lastMonthDate = new Date(
    lastYear,
    lastMonth,
    now.getDate(),
    now.getHours(),
    now.getMinutes(),
    now.getSeconds()
  );
  return lastMonthDate;
}
export function getLastYearDateTime() {
  const now = new Date();

  // 获取当前时间的前一年时间
  const lastYear = new Date(now.setFullYear(now.getFullYear() - 1));

  // 格式化为带时分秒的字符串
  const formattedLastYear = `${lastYear.getFullYear()}-${String(lastYear.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(lastYear.getDate()).padStart(2, '0')} ${String(lastYear.getHours()).padStart(
    2,
    '0'
  )}:${String(lastYear.getMinutes()).padStart(
    2,
    '0'
  )}:${String(lastYear.getSeconds()).padStart(2, '0')}`;
  return formattedLastYear;
}

function _formatNormalize(formatter) {
  if (typeof formatter === 'function') {
    return formatter;
  }
  if (typeof formatter !== 'string') {
    throw new Error('模板参数必须是string或者function');
  }
  if (formatter === 'date') {
    formatter = 'yyyy-MM-dd';
  } else if (formatter === 'datetime') {
    formatter = 'yyyy-MM-dd HH:mm:ss';
  }
  return (dateInfo) => {
    const { yyyy, MM, dd, HH, mm, ss } = dateInfo;
    return formatter
      .replace(/yyyy/g, yyyy)
      .replace(/MM/g, MM)
      .replace(/dd/g, dd)
      .replace(/HH/g, HH)
      .replace(/mm/g, mm)
      .replace(/ss/g, ss);
  };
}

// 处理菜单为树类型
export const handleTree = (list = [], parentId = 0, parentKey = 'parentId', nodeKey = 'id') => {
  let zNodes = [];
  let l = list.length;
  for (let i = 0; i < l; i++) {
    const item = list[i];
    if (item[parentKey] === parentId) {
      let obj = {
        ...item,
      };
      obj.children = handleTree(list, item[nodeKey], parentKey, nodeKey);
      zNodes.push(obj);
    }
  }
  return zNodes;
};

// 处理树为单层数组
export const treeToList = (treeList, parentId = 0, key = 'id') => {
  let list = [];
  treeList.forEach((item) => {
    let data = cloneDeep(item);
    data.parentId = parentId;
    delete data.children;
    list.push(data);
    if (item.children && item.children.length > 0) {
      list = list.concat(treeToList(item.children, item[key]));
    }
  });
  return list;
};

/**
 * 获取dom宽高
 * @param {HTMLElement} element dom对象
 * @returns { width, height }
 */
export const getElementSize = (element) => {
  const width = element.clientWidth;
  const height = element.clientHeight;
  return { width, height };
};

/**
 * sleep函数
 * @param {Number} ms 毫秒数
 * @returns ms毫秒后返回成功
 */
export const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const gcj02towgs84 = (lng, lat) => {
  const a = 6378245.0;
  const ee = 0.00669342162296594323;
  const pi = Math.PI;
  function transformlat(lng, lat) {
    let ret =
      -100.0 +
      2.0 * lng +
      3.0 * lat +
      0.2 * lat * lat +
      0.1 * lng * lat +
      0.2 * Math.sqrt(Math.abs(lng));
    ret += ((20.0 * Math.sin(6.0 * lng * pi) + 20.0 * Math.sin(2.0 * lng * pi)) * 2.0) / 3.0;
    ret += ((20.0 * Math.sin(lat * pi) + 40.0 * Math.sin((lat / 3.0) * pi)) * 2.0) / 3.0;
    ret += ((160.0 * Math.sin((lat / 12.0) * pi) + 320 * Math.sin((lat * pi) / 30.0)) * 2.0) / 3.0;
    return ret;
  }
  function transformlng(lng, lat) {
    let ret =
      300.0 + lng + 2.0 * lat + 0.1 * lng * lng + 0.1 * lng * lat + 0.1 * Math.sqrt(Math.abs(lng));
    ret += ((20.0 * Math.sin(6.0 * lng * pi) + 20.0 * Math.sin(2.0 * lng * pi)) * 2.0) / 3.0;
    ret += ((20.0 * Math.sin(lng * pi) + 40.0 * Math.sin((lng / 3.0) * pi)) * 2.0) / 3.0;
    ret +=
      ((150.0 * Math.sin((lng / 12.0) * pi) + 300.0 * Math.sin((lng / 30.0) * pi)) * 2.0) / 3.0;
    return ret;
  }
  let dlat = transformlat(lng - 105.0, lat - 35.0);
  let dlng = transformlng(lng - 105.0, lat - 35.0);
  const radlat = (lat / 180.0) * pi;
  let magic = Math.sin(radlat);
  magic = 1 - ee * magic * magic;
  const sqrtmagic = Math.sqrt(magic);
  dlat = (dlat * 180.0) / (((a * (1 - ee)) / (magic * sqrtmagic)) * pi);
  dlng = (dlng * 180.0) / ((a / sqrtmagic) * Math.cos(radlat) * pi);
  const mglat = lat + dlat;
  const mglng = lng + dlng;
  return [lng * 2 - mglng, lat * 2 - mglat];
};

// 获取文件内容
export const fetchFileAndCreateBlob = (fileUrl) => {
  return fetch(fileUrl)
    .then((response) => response.blob())
    .then((blob) => blob);
};
//文件格式转化 amr-wav
export const amrConvertWav = (divId, file) => {
  const audioElement = document.getElementById(divId);
  if (!file) {
    audioElement.src = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = function (e) {
    if (file.name.indexOf('.amr') !== -1) {
      const data = new Uint8Array(e.target.result);
      if (AMRWB.getAMRHeader(data) === AMRWB.AMR_HEADER) {
        // 二进制文件头为：#!AMR-WB文件头
        AMRWB.decodeInit();
        const buffer = AMRWB.toWAV(data); // amr转wav
        AMRWB.decodeExit();
        const url = URL.createObjectURL(
          new Blob([buffer], {
            type: 'audio/wav',
          })
        );
        audioElement.src = url;
      } else if (AMR.getAMRHeader(data) === AMR.AMR_HEADER) {
        // 二进制文件头为：#!AMR文件头
        const buffer = AMR.toWAV(data); // amr转wav
        const url = URL.createObjectURL(
          new Blob([buffer], {
            type: 'audio/wav',
          })
        );
        audioElement.src = url;
      } else {
        console.log('文件格式不支持！');
      }
    } else {
      const buffer = e.target.result;
      const url = URL.createObjectURL(
        new Blob([buffer], {
          type: 'audio/x-wav',
        })
      );
      console.log(url);
      audioElement.src = url;
    }
  };
  reader.readAsArrayBuffer(file);
};
export const convertCoordinates = (lat, lon) => {
  // 定义转换为度分秒的函数
  function toDMS(decimal) {
    // 获取度
    let degree = Math.floor(Math.abs(decimal));
    // 获取分
    let minute = Math.floor((Math.abs(decimal) - degree) * 60);
    // 获取秒，保留一位小数
    let second = ((Math.abs(decimal) - degree) * 60 - minute) * 60;
    second = Math.round(second * 10) / 10; // 保留一位小数
    // 返回度分秒字符串
    return `${degree}°${minute}′${second}″`;
  }

  // 确定经度和纬度的方向
  let lonDir = lon >= 0 ? 'E' : 'W';
  let latDir = lat >= 0 ? 'N' : 'S';

  // 转换经度和纬度为度分秒格式
  let lonDMS = toDMS(lon);
  let latDMS = toDMS(lat);

  // 返回最终的字符串
  return `${lonDir}${lonDMS},${latDir}${latDMS}`;
};
