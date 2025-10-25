# Google Sign-In Setup Guide

## 1. Get Google Sign-In Configuration

### For Android:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your Firebase project
3. Go to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth 2.0 Client IDs"
5. Choose "Android" as application type
6. Enter your package name: `com.expensebubbles.tracker`
7. Get your SHA-1 fingerprint:
   ```bash
   cd android
   ./gradlew signingReport
   ```
   Look for the SHA1 fingerprint in the debug keystore section
8. Enter the SHA-1 fingerprint in the OAuth client configuration
9. Download the `google-services.json` file and replace the existing one in `android/app/`

### For iOS:
1. In the same OAuth client creation, choose "iOS" as application type
2. Enter your bundle ID: `com.expensebubbles.tracker`
3. Download the `GoogleService-Info.plist` file
4. Add it to your iOS project in Xcode

## 2. Update AuthContext.tsx

Replace `YOUR_WEB_CLIENT_ID` in `src/contexts/AuthContext.tsx` with your actual web client ID from the OAuth configuration.

## 3. Android Configuration

The Google Services plugin is already configured in your `android/build.gradle` and `android/app/build.gradle`.

## 4. iOS Configuration

For iOS, you'll need to:
1. Add the `GoogleService-Info.plist` to your iOS project
2. Configure URL schemes in `ios/expense/Info.plist`

## 5. Test the Authentication

1. Run the app: `npm run android` or `npm run ios`
2. Try both phone number and Google sign-in
3. Make sure your Firebase project has Phone and Google authentication enabled

## Troubleshooting

- Make sure your package name matches exactly in Firebase and Google Cloud Console
- Verify that the SHA-1 fingerprint is correct
- Check that the `google-services.json` file is in the correct location
- Ensure Firebase Authentication is enabled for Phone and Google providers
