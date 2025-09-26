import { defineStore } from 'pinia';
import logger from '@/utils/log';
import { Session } from '@/utils/storage';
import { ref } from 'vue';

export const useMeetStore = defineStore('jstsiMeet', () => {
  const connection = ref();

  const userInfo = Session.get('user-info');
  const config = globalThis.$config.jitConfig;

  // 初始化JitsiMeetJS对象
  const initLib = () => {
    if (!config) return;
    try {
      logger.info(`lib-jitsi-meet version: ${JitsiMeetJS.version}`);
      JitsiMeetJS?.init({ enableAnalyticsLogging: true });
    } catch (error) {}
  };

  const onConnectionSuccess = () => {
    console.log('连接成功');
  };
  const onConnectionFailed = () => {
    console.log('连接失败');
  };
  const onConnectionDisconnect = () => {
    console.log('连接断开');
  };

  // 创建连接对象
  const createConnection = () => {
    connection.value = new JitsiMeetJS.JitsiConnection(null, null, config);

    connection.value.addEventListener(
      JitsiMeetJS.events.connection.CONNECTION_ESTABLISHED,
      onConnectionSuccess
    );
    connection.value.addEventListener(
      JitsiMeetJS.events.connection.CONNECTION_FAILED,
      onConnectionFailed
    );
    connection.value.addEventListener(
      JitsiMeetJS.events.connection.CONNECTION_DISCONNECTED,
      onConnectionDisconnect
    );
  };

  // 建立服务器连接
  const connectionToService = () => {
    connection.value.connect();
  };

  return {
    connection,
    initLib,
    createConnection,
  };
});
