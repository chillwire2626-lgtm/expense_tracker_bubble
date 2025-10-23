# Expense Bubbles

A beautiful React Native expense tracking app with bubble visualizations for trip expenses. Built with TypeScript, no Expo dependencies, and clean flat design principles.

## Features

- 🎨 **Beautiful Bubble UI** - Visualize expenses as colorful gradient bubbles
- 📱 **Cross-Platform** - Works on both iOS and Android
- 🔐 **Firebase Authentication** - Secure email/password auth with Firebase
- ☁️ **Cloud Storage** - Real-time data sync with Firebase Firestore
- 👥 **Multi-User Support** - Each user has their own separate data
- 💰 **Trip Management** - Create, edit, and delete expense trips
- 📊 **Expense Tracking** - Add detailed expense entries with categories
- 🌙 **Dark/Light Mode** - Automatic theme switching
- 📱 **Responsive Design** - Optimized for all screen sizes
- ⚡ **Fast Performance** - Built with React Native CLI and optimized components

## Prerequisites

Before running this project, make sure you have the following installed:

### Required Software
- **Node.js** (v20 or higher)
- **JDK 17** (for Android development)
- **Android Studio** with Android SDK
- **Xcode** (macOS only, for iOS development)

### Development Environment Setup

#### Android Setup
1. Install Android Studio
2. Install Android SDK (API level 33 or higher)
3. Set up Android emulator or connect physical device
4. Set `ANDROID_HOME` environment variable

#### iOS Setup (macOS only)
1. Install Xcode from App Store
2. Install Xcode Command Line Tools: `xcode-select --install`
3. Install CocoaPods: `sudo gem install cocoapods`

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expense
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase** (Required for authentication and data storage)
   
   Follow the detailed guide in [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) to:
   - Create a Firebase project
   - Enable Authentication and Firestore
   - Configure your app with Firebase credentials
   - Set up Android/iOS configuration files

4. **Install additional required packages**
   ```bash
   npm install react-native-reanimated lucide-react-native
   ```

5. **iOS Setup (macOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

## Running the App

### Start Metro Bundler
```bash
npm start
```

### Run on Android
```bash
npm run android
```

### Run on iOS (macOS only)
```bash
npm run ios
```

## Testing with Multiple Users

The app supports multiple users with separate data. You can test this by creating different accounts:

### Sample Test Accounts
1. **Ram** - Email: `ram@example.com`, Password: `password123`
2. **Mukesh** - Email: `mukesh@example.com`, Password: `password123`  
3. **Suresh** - Email: `suresh@example.com`, Password: `password123`

### How to Test Multi-User Functionality
1. Create the first account (e.g., Ram)
2. Add some trips and expenses
3. Sign out and create a second account (e.g., Mukesh)
4. Add different trips and expenses
5. Sign out and sign back in as Ram - you should see only Ram's data
6. Sign out and sign back in as Mukesh - you should see only Mukesh's data

Each user's data is completely separate and stored securely in Firebase Firestore.

## Development Scripts

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run linting
npm run lint

# Run TypeScript type checking
npm run typecheck

# Run tests
npm test
```

## Project Structure

```
expense/
├── App.tsx                          # Main app component with providers
├── android/                         # Android-specific files
├── ios/                            # iOS-specific files
├── assets/
│   └── images/                     # Image assets
├── components/                     # Reusable UI components
│   ├── GradientBackground.tsx      # Linear gradient background wrapper
│   ├── Card.tsx                    # Simple solid card component
│   ├── FAB.tsx                     # Floating action button
│   ├── Bubble.tsx                  # Main trip bubble component
│   ├── MiniBubble.tsx              # Small entry bubble component
│   ├── CreateGroupModal.tsx        # Modal for creating new trips
│   ├── AddEntryModal.tsx           # Modal for adding expense entries
│   ├── RenameModal.tsx             # Modal for renaming trips
│   └── IconButton.tsx              # Button with icon and text
├── hooks/                          # Custom React hooks
│   ├── useAuth.tsx                 # Authentication context and logic
│   └── useTrips.ts                 # Trip and expense management logic
├── lib/                            # Utility libraries
│   ├── colors.ts                   # Color schemes and gradients
│   ├── storage.ts                  # AsyncStorage wrapper
│   └── utils.ts                    # Helper functions
├── navigation/                     # Navigation configuration
│   └── index.tsx                   # Main navigation setup
├── screens/                        # App screens
│   ├── LoginScreen.tsx             # Authentication screen
│   ├── HomeScreen.tsx              # Main trips overview screen
│   └── SettingsScreen.tsx          # User settings screen
├── types/                          # TypeScript type definitions
│   └── index.ts                    # App-wide type definitions
├── babel.config.js                 # Babel configuration
├── .eslintrc.cjs                   # ESLint configuration
├── .prettierrc                     # Prettier configuration
├── metro.config.js                 # Metro bundler configuration
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## Key Files Description

### Core App Files
- **App.tsx** - Main app component with AuthProvider and navigation
- **navigation/index.tsx** - Navigation setup with authentication flow
- **types/index.ts** - TypeScript interfaces for Trip, Entry, User, etc.

### Authentication
- **hooks/useAuth.tsx** - Authentication context with login/logout/register
- **screens/LoginScreen.tsx** - Login and registration form

### Trip Management
- **hooks/useTrips.ts** - CRUD operations for trips and entries with AsyncStorage
- **screens/HomeScreen.tsx** - Main screen with trip bubbles and detail modal
- **components/Bubble.tsx** - Visual trip representation with gradient

### UI Components
- **components/GradientBackground.tsx** - Linear gradient background
- **components/Card.tsx** - Simple solid card with shadow/elevation
- **components/FAB.tsx** - Floating action button for creating trips
- **components/MiniBubble.tsx** - Small expense entry visualization

### Utilities
- **lib/colors.ts** - Color schemes, gradients, and theme helpers
- **lib/storage.ts** - Typed AsyncStorage wrapper with error handling
- **lib/utils.ts** - Currency formatting, date helpers, validation

## Architecture & Design Principles

### No Expo Dependencies
- Pure React Native CLI setup
- No Expo modules or configuration
- Direct native module usage

### Clean UI Design
- **No blur/glass effects** - Solid backgrounds and clean shadows
- **Flat design** - Simple cards with subtle elevation
- **Gradient accents** - Used sparingly for visual interest
- **Consistent spacing** - 8px grid system

### State Management
- **React Context** for authentication state
- **Custom hooks** for trip management
- **AsyncStorage** for local persistence
- **Debounced saves** for performance

### TypeScript
- **Strict mode** enabled
- **No any types** unless absolutely necessary
- **Comprehensive interfaces** for all data structures

## Troubleshooting

### Common Issues

#### Android Build Issues
```bash
# Clean and rebuild
cd android
./gradlew clean
cd ..
npm run android
```

#### iOS Build Issues
```bash
# Clean and reinstall pods
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npm run ios
```

#### Metro Bundler Issues
```bash
# Clear Metro cache
npx react-native start --reset-cache
```

#### Reanimated Plugin Issues
- Ensure `react-native-reanimated/plugin` is **last** in babel.config.js plugins array
- Restart Metro bundler after babel config changes

### Performance Tips
- Use `FlatList` for large lists of trips/entries
- Implement proper `keyExtractor` functions
- Use `useCallback` and `useMemo` for expensive operations
- Debounce AsyncStorage writes

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests: `npm test`
5. Run linting: `npm run lint`
6. Run type checking: `npm run typecheck`
7. Commit your changes: `git commit -m 'Add feature'`
8. Push to the branch: `git push origin feature-name`
9. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ using React Native CLI and TypeScript**