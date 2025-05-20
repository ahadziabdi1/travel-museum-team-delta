import winston from 'winston';
import path from 'path';
import fs from 'fs';

const logDir = 'logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logger = winston.createLogger({
    level: 'silly',
    format: winston.format.combine(
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      winston.format.printf(({ timestamp, level, message }) => {
        return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
      })
    ),
    transports: [
      // Error logs (only errors)
      new winston.transports.File({
        filename: path.join(logDir, 'error.log'),
        level: 'error',
      }),
  
      // Warn logs (only warns)
      new winston.transports.File({
        filename: path.join(logDir, 'warn.log'),
        level: 'warn',
      }),
  
      // Info logs (only infos)
      new winston.transports.File({
        filename: path.join(logDir, 'info.log'),
        level: 'info',
      }),
  
      // Combined logs (all levels)
      new winston.transports.File({
        filename: path.join(logDir, 'combined.log'),
      }),
  
      // Console (colorized, all levels)
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.simple()
        ),
      }),
    ],
  });

export default logger;
