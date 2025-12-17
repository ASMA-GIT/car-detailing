# Car Detailing App

A React Native mobile application built with Expo and TypeScript for managing car detailing services.

## 🚀 Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform and toolchain
- **TypeScript** - Type-safe JavaScript
- **Prisma** - Database ORM (configured, not yet installed)

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (optional, can use npx)
- iOS Simulator (for iOS development) or Android Emulator (for Android development)

## 🛠️ Getting Started

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables template
cp .env.example .env
# Edit .env with your actual values
```

### Running the App

```bash
# Start the Expo development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run in web browser
npm run web
```

## 📁 Project Structure

The project follows a well-organized folder structure:

```text
src/
├── api/          # API client and endpoints
├── components/   # Reusable UI components
├── constants/    # App-wide constants
├── context/      # React Context providers
├── hooks/        # Custom React hooks
├── navigation/   # Navigation configuration
├── screens/      # App screens
├── services/     # Business logic services
├── store/        # State management
├── styles/       # Shared styles and themes
└── utils/        # Utility functions
```

For detailed structure documentation, see [docs/STRUCTURE.md](./docs/STRUCTURE.md).

## 📜 Available Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser
- `npm run docs:update-structure` - Update project structure documentation

## 🔧 Configuration

- **TypeScript**: Configured with path aliases (see `tsconfig.json`)
- **Expo**: Configuration in `app.json`
- **Environment Variables**: Use `.env` file (see `.env.example`)

## 📚 Documentation

- [Project Structure](./docs/STRUCTURE.md) - Detailed folder structure and organization
- [Documentation Guide](./docs/DOCUMENTATION_GUIDE.md) - How to maintain project documentation
- [Logging Guide](./docs/LOGGING.md) - Logging setup, usage, and how to access logs

## 🗄️ Database Setup (Optional)

If using Prisma:

```bash
# Install Prisma
npm install prisma @prisma/client

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev
```

## 🚧 Development Status

This project is in active development. Current features:

- ✅ Project structure setup
- ✅ Basic navigation setup
- ✅ Context API for state management
- ✅ API client structure
- ⏳ Authentication flow (in progress)
- ⏳ Car detailing features (planned)

## 📝 License

Private project
