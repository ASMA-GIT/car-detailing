import { logger as createLogger, consoleTransport } from 'react-native-logs';

// Determine log level based on environment
const getLogLevel = (): 'debug' | 'info' | 'warn' | 'error' => {
  const env = process.env.EXPO_PUBLIC_APP_ENV || 'development';
  
  switch (env) {
    case 'production':
      // Minimal logging in production - only errors and warnings
      return 'warn';
    case 'staging':
      // Info level for staging - includes info, warnings, and errors
      return 'info';
    case 'development':
    default:
      // Debug level for development - shows all logs
      return 'debug';
  }
};

// Configure logger
const config = {
  severity: getLogLevel(),
  transport: consoleTransport,
  transportOptions: {
    colors: {
      info: 'blueBright',
      warn: 'yellowBright',
      error: 'redBright',
      debug: 'white',
    },
    // In production, we can disable colors for better performance
    colorsEnabled: process.env.EXPO_PUBLIC_APP_ENV !== 'production',
  },
  // Enable async logging for better performance
  async: true,
  dateFormat: 'time',
  printLevel: true,
  printDate: true,
  enabledExtensions: ['*'],
};

// Create logger instance
export const logger = createLogger(config);

// Export convenience methods with context
export const log = {
  debug: (message: string, ...args: unknown[]) => {
    logger.debug(message, ...args);
  },
  info: (message: string, ...args: unknown[]) => {
    logger.info(message, ...args);
  },
  warn: (message: string, ...args: unknown[]) => {
    logger.warn(message, ...args);
  },
  error: (message: string, error?: Error | unknown, ...args: unknown[]) => {
    logger.error(message, error, ...args);
  },
};

// Export logger instance for advanced usage
export default logger;

