import { DateFormat } from '@/utils/common';

class Logger {
  constructor() {
    this.logs = [];
    this.maxLogs = 1000; // 最大日志条数
  }

  // 添加日志
  log(level, message, data = null) {
    const logEntry = {
      timestamp: DateFormat(new Date()),
      level,
      message,
      data: data ? JSON.stringify(data, null, 2) : null,
    };

    this.logs.push(logEntry);

    // 限制日志数量
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    console.log(`[${logEntry.timestamp}] ${level}: ${message}`, data || '');
    return logEntry;
  }

  info(message, data = null) {
    return this.log('INFO', message, data);
  }

  warn(message, data = null) {
    return this.log('WARN', message, data);
  }

  error(message, data = null) {
    return this.log('ERROR', message, data);
  }

  debug(message, data = null) {
    return this.log('DEBUG', message, data);
  }

  // 生成日志文件并下载
  downloadLogs(filename = 'web-logs.txt') {
    const logText = this.formatLogs();
    this.downloadFile(logText, filename, 'text/plain');
  }

  // 格式化日志
  formatLogs() {
    return this.logs
      .map(
        (log) =>
          `[${log.timestamp}] ${log.level}: ${log.message}` +
          (log.data ? `\nData: ${log.data}\n` : '')
      )
      .join('\n');
  }

  // 下载文件
  downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();

    // 清理
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  // 清空日志
  clear() {
    this.logs = [];
  }

  // 获取日志数量
  get count() {
    return this.logs.length;
  }
}

const logger = new Logger();
export default logger;
