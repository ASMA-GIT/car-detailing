#!/usr/bin/env node

/**
 * Script to automatically update docs/STRUCTURE.md with current project structure
 * Run with: node scripts/update-structure-docs.js
 */

const fs = require('fs');
const path = require('path');

const IGNORE_PATTERNS = [
  'node_modules',
  '.expo',
  '.git',
  'dist',
  'build',
  '.next',
  'coverage',
];

const ROOT_DIR = path.join(__dirname, '..');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');
const STRUCTURE_FILE = path.join(DOCS_DIR, 'STRUCTURE.md');

function shouldIgnore(dir) {
  return IGNORE_PATTERNS.some(pattern => dir.includes(pattern));
}

function getFileTree(dir, prefix = '', isLast = true, depth = 0, maxDepth = 4) {
  if (depth > maxDepth || shouldIgnore(dir)) {
    return '';
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true })
    .filter(entry => {
      const fullPath = path.join(dir, entry.name);
      return !shouldIgnore(fullPath);
    })
    .sort((a, b) => {
      // Directories first, then files
      if (a.isDirectory() && !b.isDirectory()) return -1;
      if (!a.isDirectory() && b.isDirectory()) return 1;
      return a.name.localeCompare(b.name);
    });

  let output = '';
  const connector = isLast ? '└─' : '├─';
  const dirName = path.basename(dir);
  
  if (depth > 0) {
    output += `${prefix}${connector} ${dirName}${dirName === 'src' ? '                           # Main source code' : ''}\n`;
  }

  const newPrefix = prefix + (isLast ? '   ' : '│  ');

  entries.forEach((entry, index) => {
    const isLastEntry = index === entries.length - 1;
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      output += getFileTree(fullPath, newPrefix, isLastEntry, depth + 1, maxDepth);
    } else {
      const fileConnector = isLastEntry ? '└─' : '├─';
      output += `${newPrefix}${fileConnector} ${entry.name}\n`;
    }
  });

  return output;
}

function countFiles(dir, extensions = ['.ts', '.tsx', '.js', '.jsx']) {
  if (shouldIgnore(dir)) {
    return { files: 0, dirs: 0 };
  }

  let files = 0;
  let dirs = 0;

  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    entries.forEach(entry => {
      const fullPath = path.join(dir, entry.name);
      
      if (shouldIgnore(fullPath)) return;

      if (entry.isDirectory()) {
        dirs++;
        const subCount = countFiles(fullPath, extensions);
        files += subCount.files;
        dirs += subCount.dirs;
      } else if (extensions.some(ext => entry.name.endsWith(ext))) {
        files++;
      }
    });
  } catch (err) {
    // Ignore permission errors
  }

  return { files, dirs };
}

function getDirectoryBreakdown() {
  const srcDir = path.join(ROOT_DIR, 'src');
  const breakdown = {};

  function analyzeDir(dir, relativePath = '') {
    if (shouldIgnore(dir)) return;

    const entries = fs.readdirSync(dir, { withFileTypes: true })
      .filter(entry => !shouldIgnore(path.join(dir, entry.name)));

    const files = entries.filter(e => e.isFile() && (e.name.endsWith('.ts') || e.name.endsWith('.tsx')));
    const dirs = entries.filter(e => e.isDirectory());

    if (files.length > 0 || dirs.length > 0) {
      breakdown[relativePath || '/src'] = {
        files: files.map(f => f.name),
        dirs: dirs.map(d => d.name),
      };
    }

    dirs.forEach(subDir => {
      const subPath = path.join(dir, subDir.name);
      const newRelativePath = relativePath ? `${relativePath}/${subDir.name}` : subDir.name;
      analyzeDir(subPath, newRelativePath);
    });
  }

  if (fs.existsSync(srcDir)) {
    analyzeDir(srcDir);
  }

  return breakdown;
}

function generateStructureDoc() {
  const fileCount = countFiles(ROOT_DIR);
  const srcCount = countFiles(path.join(ROOT_DIR, 'src'));
  
  const tree = getFileTree(ROOT_DIR);
  
  const now = new Date().toISOString().split('T')[0];
  
  const doc = `# Project Structure

> **Last Updated:** ${now} (Auto-generated)
> 
> This document is automatically maintained to reflect the current project structure. Run \`npm run docs:update-structure\` to regenerate.

This document outlines the folder structure and organization of the car-detailing-app.

## Current Folder Structure

\`\`\`
${tree}\`\`\`

## File Count Summary

- **Total TypeScript/TSX files in src/:** ${srcCount.files}
- **Total directories in src/:** ${srcCount.dirs}
- **Configuration files:** package.json, tsconfig.json, app.json, .env.example
- **Documentation files:** README.md, docs/STRUCTURE.md
- **Prisma files:** schema.prisma

## Directory Breakdown

### \`/src/api/\`
- **Purpose:** API client and endpoint definitions
- **Files:** client.ts, endpoints/, types/

### \`/src/components/\`
- **Purpose:** Reusable UI components
- **Current Components:** Button/

### \`/src/constants/\`
- **Purpose:** App-wide constants
- **Files:** colors.ts, routes.ts, spacing.ts

### \`/src/context/\`
- **Purpose:** React Context providers
- **Files:** AuthContext.tsx, ThemeContext.tsx

### \`/src/hooks/\`
- **Purpose:** Custom React hooks
- **Files:** useAuth.ts, useFetch.ts

### \`/src/navigation/\`
- **Purpose:** Navigation configuration
- **Files:** AppNavigator.tsx, AuthNavigator.tsx, types.ts

### \`/src/screens/\`
- **Purpose:** App screens/components
- **Files:** auth/, home/, profile/

### \`/src/services/\`
- **Purpose:** Business logic and domain services
- **Files:** authService.ts, userService.ts

### \`/src/store/\`
- **Purpose:** State management (currently placeholders)
- **Files:** index.ts, slices/

### \`/src/styles/\`
- **Purpose:** Shared styles and themes
- **Files:** global.ts, themes.ts

### \`/src/utils/\`
- **Purpose:** Utility functions
- **Files:** formatDate.ts, helpers.ts

## Best Practices & Recommendations

### 1. **Component Organization**
- Use feature-based folders for complex components
- Each component should have its own folder with \`ComponentName.tsx\` and \`index.ts\`
- Export components through \`index.ts\` for cleaner imports

### 2. **Path Aliases**
The project uses TypeScript path aliases configured in \`tsconfig.json\`:
\`\`\`typescript
import { Button } from '@/components/Button';
import { colors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
\`\`\`

### 3. **State Management Options**
- **Context API**: Good for simple global state (Auth, Theme) - ✅ Currently implemented
- **Zustand**: Lightweight, simple API, great for small-medium apps
- **Redux Toolkit**: More boilerplate but powerful for complex state
- **Jotai**: Atomic state management, great for fine-grained reactivity

### 4. **API Layer**
- Centralize API client configuration in \`src/api/client.ts\`
- Organize endpoints by feature in \`src/api/endpoints/\`
- Use services for business logic that combines multiple API calls

### 5. **Navigation**
- ⚠️ **Note:** React Navigation is referenced but not installed
- Install when ready: \`npm install @react-navigation/native @react-navigation/stack\`
- Use TypeScript types for type-safe navigation
- Separate navigators for auth and main app flows

### 6. **Environment Variables**
- Use \`EXPO_PUBLIC_\` prefix for variables accessible in the app
- Never commit \`.env\` file (already in \`.gitignore\`)
- Copy \`.env.example\` to \`.env\` and fill in your values

### 7. **Prisma Setup**
- Install Prisma: \`npm install prisma @prisma/client\`
- Initialize: \`npx prisma init\` (already done)
- Generate client: \`npx prisma generate\`
- Run migrations: \`npx prisma migrate dev\`

## Alternative Structure Considerations

### Option 1: Feature-Based Structure (for larger apps)
\`\`\`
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
\`\`\`

### Option 2: Domain-Driven Design (for complex business logic)
\`\`\`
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
\`\`\`

### Current Structure Benefits
- ✅ Clear separation of concerns
- ✅ Easy to find files
- ✅ Scales well for medium-sized apps
- ✅ Familiar to most React Native developers
- ✅ Works well with TypeScript path aliases

## Next Steps

1. **Install Dependencies** (if using navigation):
   \`\`\`bash
   npm install @react-navigation/native @react-navigation/stack
   npm install react-native-screens react-native-safe-area-context
   \`\`\`

2. **Set up Environment Variables**:
   \`\`\`bash
   cp .env.example .env
   # Edit .env with your actual values
   \`\`\`

3. **Set up Prisma** (if using database):
   \`\`\`bash
   npm install prisma @prisma/client
   npx prisma generate
   \`\`\`

4. **Choose State Management**:
   - Uncomment and configure your preferred solution in \`src/store/\`

5. **Configure API Client**:
   - Update \`src/api/client.ts\` with your actual API setup (Supabase, REST API, GraphQL, etc.)
`;

  return doc;
}

// Main execution
try {
  if (!fs.existsSync(DOCS_DIR)) {
    fs.mkdirSync(DOCS_DIR, { recursive: true });
  }

  const doc = generateStructureDoc();
  fs.writeFileSync(STRUCTURE_FILE, doc, 'utf8');
  
  console.log('✅ Successfully updated docs/STRUCTURE.md');
  console.log(`📊 File count: ${countFiles(path.join(ROOT_DIR, 'src')).files} TypeScript files`);
} catch (error) {
  console.error('❌ Error updating structure documentation:', error);
  process.exit(1);
}

