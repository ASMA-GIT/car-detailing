# Project Structure

> **Last Updated:** 2025-12-22 (Auto-generated)
> 
> This document is automatically maintained to reflect the current project structure. Run `npm run docs:update-structure` to regenerate.

This document outlines the folder structure and organization of the car-detailing-app.

## Current Folder Structure

```
   ├─ assets
   │  ├─ adaptive-icon.png
   │  ├─ favicon.png
   │  ├─ icon.png
   │  └─ splash-icon.png
   ├─ docs
   │  ├─ DOCUMENTATION_GUIDE.md
   │  ├─ LOGGING.md
   │  └─ STRUCTURE.md
   ├─ prisma
   │  ├─ migrations
   │  └─ schema.prisma
   ├─ scripts
   │  └─ update-structure-docs.js
   ├─ src                           # Main source code
   │  ├─ api
   │  │  ├─ endpoints
   │  │  │  ├─ auth.ts
   │  │  │  └─ users.ts
   │  │  ├─ types
   │  │  │  └─ index.ts
   │  │  └─ client.ts
   │  ├─ components
   │  │  ├─ Button
   │  │  │  ├─ Button.tsx
   │  │  │  └─ index.ts
   │  │  └─ Card
   │  ├─ constants
   │  │  ├─ colors.ts
   │  │  ├─ routes.ts
   │  │  └─ spacing.ts
   │  ├─ context
   │  │  ├─ AuthContext.tsx
   │  │  └─ ThemeContext.tsx
   │  ├─ hooks
   │  │  ├─ useAuth.ts
   │  │  └─ useFetch.ts
   │  ├─ navigation
   │  │  ├─ AppNavigator.tsx
   │  │  ├─ AuthNavigator.tsx
   │  │  └─ types.ts
   │  ├─ screens
   │  │  ├─ auth
   │  │  │  ├─ LoginScreen.tsx
   │  │  │  └─ RegisterScreen.tsx
   │  │  ├─ home
   │  │  │  └─ HomeScreen.tsx
   │  │  └─ profile
   │  │     └─ ProfileScreen.tsx
   │  ├─ services
   │  │  ├─ authService.ts
   │  │  └─ userService.ts
   │  ├─ store
   │  │  ├─ slices
   │  │  │  ├─ authSlice.ts
   │  │  │  └─ userSlice.ts
   │  │  └─ index.ts
   │  ├─ styles
   │  │  ├─ global.ts
   │  │  └─ themes.ts
   │  ├─ utils
   │  │  ├─ formatDate.ts
   │  │  ├─ helpers.ts
   │  │  └─ logger.ts
   │  ├─ App.tsx
   │  └─ index.tsx
   ├─ .env.example
   ├─ app.json
   ├─ package-lock.json
   ├─ package.json
   ├─ README.md
   └─ tsconfig.json
```

## File Count Summary

- **Total TypeScript/TSX files in src/:** 32
- **Total directories in src/:** 19
- **Configuration files:** package.json, tsconfig.json, app.json
- **Documentation files:** README.md, docs/DOCUMENTATION_GUIDE.md, docs/LOGGING.md, docs/STRUCTURE.md
- **Prisma files:** schema.prisma

## Directory Breakdown

### `/src/api/`
- **Purpose:** API client and endpoint definitions
- **Files:** client.ts, endpoints/, types/

### `/src/components/`
- **Purpose:** Reusable UI components
- **Current Components:** Button/, Card/

### `/src/constants/`
- **Purpose:** App-wide constants
- **Files:** colors.ts, routes.ts, spacing.ts

### `/src/context/`
- **Purpose:** React Context providers
- **Files:** AuthContext.tsx, ThemeContext.tsx

### `/src/hooks/`
- **Purpose:** Custom React hooks
- **Files:** useAuth.ts, useFetch.ts

### `/src/navigation/`
- **Purpose:** Navigation configuration
- **Files:** AppNavigator.tsx, AuthNavigator.tsx, types.ts

### `/src/screens/`
- **Purpose:** App screens/components
- **Files:** auth/, home/, profile/

### `/src/services/`
- **Purpose:** Business logic and domain services
- **Files:** authService.ts, userService.ts

### `/src/store/`
- **Purpose:** State management (currently placeholders)
- **Files:** index.ts, slices/

### `/src/styles/`
- **Purpose:** Shared styles and themes
- **Files:** global.ts, themes.ts

### `/src/utils/`
- **Purpose:** Utility functions
- **Files:** formatDate.ts, helpers.ts, logger.ts

## Best Practices & Recommendations

### 1. **Component Organization**
- Use feature-based folders for complex components
- Each component should have its own folder with `ComponentName.tsx` and `index.ts`
- Export components through `index.ts` for cleaner imports

### 2. **Path Aliases**
The project uses TypeScript path aliases configured in `tsconfig.json`:
```typescript
import { Button } from '@/components/Button';
import { colors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
```

### 3. **State Management Options**
- **Context API**: Good for simple global state (Auth, Theme) - ✅ Currently implemented
- **Zustand**: Lightweight, simple API, great for small-medium apps
- **Redux Toolkit**: More boilerplate but powerful for complex state
- **Jotai**: Atomic state management, great for fine-grained reactivity

### 4. **API Layer**
- Centralize API client configuration in `src/api/client.ts`
- Organize endpoints by feature in `src/api/endpoints/`
- Use services for business logic that combines multiple API calls

### 5. **Navigation**
- ⚠️ **Note:** React Navigation is referenced but not installed
- Install when ready: `npm install @react-navigation/native @react-navigation/stack`
- Use TypeScript types for type-safe navigation
- Separate navigators for auth and main app flows

### 6. **Environment Variables**
- Use `EXPO_PUBLIC_` prefix for variables accessible in the app
- Never commit `.env` file (already in `.gitignore`)
- Copy `.env.example` to `.env` and fill in your values

### 7. **Prisma Setup**
- Install Prisma: `npm install prisma @prisma/client`
- Initialize: `npx prisma init`
- Generate client: `npx prisma generate`
- Run migrations: `npx prisma migrate dev`

## Alternative Structure Considerations

### Option 1: Feature-Based Structure (for larger apps)
```
src/
├─ features/
│   ├─ auth/
│   │   ├─ components/
│   │   ├─ screens/
│   │   ├─ services/
│   │   └─ hooks/
│   └─ bookings/
│       ├─ components/
│       ├─ screens/
│       └─ services/
├─ shared/
│   ├─ components/
│   ├─ utils/
│   └─ constants/
```

### Option 2: Domain-Driven Design (for complex business logic)
```
src/
├─ domains/
│   ├─ auth/
│   ├─ bookings/
│   └─ users/
├─ infrastructure/
│   ├─ api/
│   └─ storage/
└─ presentation/
    ├─ components/
    └─ screens/
```

### Current Structure Benefits
- ✅ Clear separation of concerns
- ✅ Easy to find files
- ✅ Scales well for medium-sized apps
- ✅ Familiar to most React Native developers
- ✅ Works well with TypeScript path aliases

## Next Steps

1. **Install Dependencies** (if using navigation):
   ```bash
   npm install @react-navigation/native @react-navigation/stack
   npm install react-native-screens react-native-safe-area-context
   ```

2. **Set up Environment Variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your actual values
   ```

3. **Set up Prisma** (if using database):
   ```bash
   npm install prisma @prisma/client
   npx prisma generate
   ```

4. **Choose State Management**:
   - Uncomment and configure your preferred solution in `src/store/`

5. **Configure API Client**:
   - Update `src/api/client.ts` with your actual API setup (Supabase, REST API, GraphQL, etc.)
