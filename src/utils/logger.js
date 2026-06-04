// 日志工具
const fs = require('fs');
const path = require('path');

// 日志级别
const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3
};

class Logger {
  constructor() {
    this.level = LOG_LEVELS['info'];
    this.logsDir = path.join(__dirname, '../../logs');
    this.ensureLogsDir();
  }

  ensureLogsDir() {
    if (!fs.existsSync(this.logsDir)) {
      fs.mkdirSync(this.logsDir, { recursive: true });
    }
  }

  getTimestamp() {
    return new Date().toISOString();
  }

  formatMessage(level, message, data = {}) {
    return JSON.stringify({
      timestamp: this.getTimestamp(),
      level,
      message,
      ...data
    });
  }

  writeLog(level, message, data = {}) {
    if (LOG_LEVELS[level] > this.level) return;

    const formatted = this.formatMessage(level, message, data);
    console.log(formatted);

    // 写入文件
    const logFile = path.join(this.logsDir, `${level}.log`);
    fs.appendFileSync(logFile, formatted + '\n');
  }

  error(message, data = {}) {
    this.writeLog('error', message, data);
  }

  warn(message, data = {}) {
    this.writeLog('warn', message, data);
  }

  info(message, data = {}) {
    this.writeLog('info', message, data);
  }

  debug(message, data = {}) {
    this.writeLog('debug', message, data);
  }
}

module.exports = new Logger();
