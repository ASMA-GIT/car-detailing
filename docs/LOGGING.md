# Logging Guide

This document explains how logging works in the car-detailing-app, how logs are stored, and how to access them.

## Overview

The project uses `react-native-logs` for structured logging with environment-based log levels. This ensures minimal logging in production while providing detailed logs during development.

## Configuration

### Log Levels by Environment

- **Development**: `debug` - Shows all logs (debug, info, warn, error)
- **Staging**: `info` - Shows info, warnings, and errors
- **Production**: `warn` - Shows only warnings and errors (minimal logging)

### Environment Variable

Set `EXPO_PUBLIC_APP_ENV` in your `.env` file:

```bash
EXPO_PUBLIC_APP_ENV=development  # or 'staging' or 'production'
```

## Usage

### Basic Logging

```typescript
import { log } from '@/utils/logger';

// Debug logs (only in development/staging)
log.debug('User clicked button', { buttonId: 'submit' });

// Info logs (development/staging)
log.info('User logged in', { userId: '123' });

// Warnings (all environments)
log.warn('API response took longer than expected', { duration: 5000 });

// Errors (all environments)
log.error('Failed to fetch user data', error, { userId: '123' });
```

### Advanced Usage

```typescript
import logger from '@/utils/logger';

// Create a logger with a specific tag/context
const apiLogger = logger.extend({ tag: 'API' });
apiLogger.info('Request sent', { endpoint: '/users' });
```

## How Logs Are Stored

### Current Implementation (Console Transport)

**By default, logs are output to the console only:**

- **Development**: Logs appear in:
  - Terminal/console where Expo dev server is running
  - React Native Debugger (if connected)
  - Browser console (for web)
  - Metro bundler output

- **Production**: Only warnings and errors are logged to console

### Log Storage Locations

1. **Development/Staging**:
   - Console output (terminal/Metro bundler)
   - React Native Debugger
   - Browser DevTools (web)

2. **Production**:
   - Console output (minimal - warnings/errors only)
   - Device logs (iOS: Console.app, Android: logcat)

### Accessing Logs

#### During Development

1. **Terminal/Metro Bundler**:
   ```bash
   npm start
   # Logs appear in the terminal output
   ```

2. **React Native Debugger**:
   - Open React Native Debugger
   - Connect to your app
   - View logs in the console tab

3. **Browser DevTools (Web)**:
   - Open browser DevTools (F12)
   - Go to Console tab
   - View all logs

#### In Production

1. **iOS Device Logs**:
   ```bash
   # Connect device and view logs
   xcrun simctl spawn booted log stream --predicate 'processImagePath contains "car-detailing"'
   
   # Or use Console.app on Mac
   # Open Console.app > Select your device > Filter by app name
   ```

2. **Android Device Logs**:
   ```bash
   # View logs via adb
   adb logcat | grep "car-detailing"
   
   # Or use Android Studio Logcat
   # View > Tool Windows > Logcat
   ```

3. **Expo Go App**:
   - Shake device or press `Cmd+D` (iOS) / `Cmd+M` (Android)
   - Open "Show Dev Menu"
   - View logs in the console

## Future Integration with Logging Services

The logger is designed to easily integrate with external logging services:

### Sentry Integration (Recommended)

```typescript
// In src/utils/logger.ts
import * as Sentry from '@sentry/react-native';

// Add Sentry transport
logger.addTransport((log) => {
  if (log.level === 'error') {
    Sentry.captureException(log.msg, {
      level: 'error',
      extra: log.data,
    });
  }
});
```

**Benefits:**
- Automatic error tracking
- Stack traces with source maps
- User context and breadcrumbs
- Performance monitoring
- Access via Sentry dashboard

### Firebase Crashlytics Integration

```typescript
// In src/utils/logger.ts
import crashlytics from '@react-native-firebase/crashlytics';

logger.addTransport((log) => {
  if (log.level === 'error') {
    crashlytics().recordError(new Error(log.msg));
  }
  crashlytics().log(`${log.level}: ${log.msg}`);
});
```

**Benefits:**
- Crash reporting
- Non-fatal error tracking
- Custom logs
- Access via Firebase Console

### Custom Remote Logging

You can add custom transports to send logs to your own backend:

```typescript
logger.addTransport(async (log) => {
  await fetch('https://your-api.com/logs', {
    method: 'POST',
    body: JSON.stringify({
      level: log.level,
      message: log.msg,
      data: log.data,
      timestamp: log.timestamp,
    }),
  });
});
```

## Best Practices

1. **Use appropriate log levels**:
   - `debug`: Detailed information for debugging
   - `info`: General information about app flow
   - `warn`: Warning messages for potential issues
   - `error`: Error messages for failures

2. **Don't log sensitive data**:
   ```typescript
   // ❌ Bad
   log.info('User logged in', { password: user.password });
   
   // ✅ Good
   log.info('User logged in', { userId: user.id });
   ```

3. **Include context**:
   ```typescript
   // ✅ Good - includes context
   log.error('API request failed', error, {
     endpoint: '/users',
     method: 'GET',
     userId: user.id,
   });
   ```

4. **Use structured logging**:
   ```typescript
   // ✅ Good - structured data
   log.info('Order created', {
     orderId: order.id,
     amount: order.total,
     userId: order.userId,
   });
   ```

## Troubleshooting

### Logs not appearing?

1. Check `EXPO_PUBLIC_APP_ENV` is set correctly
2. Verify log level matches your environment
3. Check Metro bundler is running
4. Clear cache: `npm start -- --reset-cache`

### Too many logs in production?

- Ensure `EXPO_PUBLIC_APP_ENV=production` is set
- Production only logs warnings and errors
- Review and remove unnecessary debug/info logs

## Next Steps

1. **For Production**: Consider integrating Sentry or Firebase Crashlytics
2. **For Debugging**: Use React Native Debugger for better log viewing
3. **For Monitoring**: Set up remote logging for production error tracking

