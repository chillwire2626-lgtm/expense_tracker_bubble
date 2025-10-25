# Firebase Setup Guide

This guide will help you set up Firebase Authentication and Firestore for your Expense Bubbles app.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `expense-bubbles` (or your preferred name)
4. Enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Add Android App

1. In your Firebase project, click "Add app" and select Android
2. Enter package name: `com.expensebubbles.tracker` (or your app's package name)
3. Enter app nickname: `Expense Bubbles`
4. Click "Register app"
5. Download the `google-services.json` file
6. Place it in `android/app/` directory

## Step 3: Add iOS App (if developing for iOS)

1. Click "Add app" and select iOS
2. Enter bundle ID: `com.expensebubbles.tracker` (or your app's bundle ID)
3. Enter app nickname: `Expense Bubbles`
4. Click "Register app"
5. Download the `GoogleService-Info.plist` file
6. Place it in `ios/expense/` directory

## Step 4: Enable Authentication

1. In Firebase Console, go to "Authentication" > "Sign-in method"
2. Enable "Email/Password" provider
3. Click "Save"

## Step 5: Enable Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location for your database
5. Click "Done"

## Step 6: Update Firebase Configuration

1. In Firebase Console, go to "Project Settings" (gear icon)
2. Scroll down to "Your apps" section
3. Copy the configuration values
4. Update `lib/firebase.ts` with your actual configuration:

```typescript
export const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-actual-app-id"
};
```

## Step 7: Install Firebase Dependencies

The Firebase packages are already installed. If you need to reinstall:

```bash
npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore
```

## Step 8: Configure Android

1. Add the following to `android/build.gradle` (project level):

```gradle
buildscript {
    dependencies {
        classpath 'com.google.gms:google-services:4.3.15'
    }
}
```

2. Add the following to `android/app/build.gradle`:

```gradle
apply plugin: 'com.google.gms.google-services'

dependencies {
    implementation platform('com.google.firebase:firebase-bom:32.7.0')
    implementation 'com.google.firebase:firebase-analytics'
}
```

## Step 9: Configure iOS (if developing for iOS)

1. Install CocoaPods dependencies:

```bash
cd ios && pod install && cd ..
```

## Step 10: Test the Setup

1. Run the app: `npm run android` or `npm run ios`
2. Try creating a new account
3. Check Firebase Console > Authentication to see the new user
4. Check Firebase Console > Firestore Database to see the user's data

## Sample User Accounts

You can create these test accounts:

1. **Ram** - Email: `ram@example.com`, Password: `password123`
2. **Mukesh** - Email: `mukesh@example.com`, Password: `password123`
3. **Suresh** - Email: `suresh@example.com`, Password: `password123`

Each user will have their own separate data stored in Firestore under their user ID.

## Security Rules (Production)

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Users can only access their own trips
      match /trips/{tripId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
        
        // Users can only access their own entries
        match /entries/{entryId} {
          allow read, write: if request.auth != null && request.auth.uid == userId;
        }
      }
    }
  }
}
```

## Troubleshooting

- **Build errors**: Make sure `google-services.json` is in the correct location
- **Authentication errors**: Check if Email/Password is enabled in Firebase Console
- **Database errors**: Ensure Firestore is created and rules allow access
- **Network errors**: Check your internet connection and Firebase project status
