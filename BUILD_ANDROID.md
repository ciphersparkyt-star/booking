# Building Android APK

Your Hall Booking Manager web app has been configured with Capacitor for Android conversion.

## Prerequisites

Before building the APK, you need to install:

1. **Android Studio** - Download from https://developer.android.com/studio
2. **Java JDK 17+** - Usually included with Android Studio
3. **Android SDK** - Installed via Android Studio SDK Manager

## Step-by-Step Build Instructions

### 1. Install Dependencies (Already Done)
```bash
npm install
```

### 2. Build the Web App
```bash
npm run build
```

### 3. Sync with Android
```bash
npx cap sync android
```

### 4. Open in Android Studio
```bash
npx cap open android
```

This will open the Android project in Android Studio.

### 5. Build APK in Android Studio

**Option A: Debug APK (for testing)**
- In Android Studio: Build → Build Bundle(s) / APK(s) → Build APK(s)
- Location: `android/app/build/outputs/apk/debug/app-debug.apk`

**Option B: Release APK (for distribution)**
1. In Android Studio: Build → Generate Signed Bundle / APK
2. Select "APK" and click Next
3. Create or select a keystore (required for Play Store)
4. Choose "release" build variant
5. Click Finish
6. Location: `android/app/build/outputs/apk/release/app-release.apk`

### 6. Alternative: Command Line Build

If you prefer command line:

```bash
cd android
./gradlew assembleDebug    # Debug APK
./gradlew assembleRelease  # Release APK (requires signing config)
```

## Installing APK on Device

### Via USB
1. Enable "Developer Options" and "USB Debugging" on your Android device
2. Connect device via USB
3. Run: `adb install android/app/build/outputs/apk/debug/app-debug.apk`

### Via File Transfer
1. Copy the APK file to your device
2. Open the APK file on the device
3. Enable "Install from Unknown Sources" if prompted
4. Tap "Install"

## App Configuration

The app is configured with:
- **App ID**: `com.hallbooking.manager`
- **App Name**: Hall Booking Manager
- **Theme Color**: #7C3AED (Purple)
- **Splash Screen**: 2 seconds with purple background

## Updating the App

After making changes to your web app:

```bash
npm run build
npx cap sync android
npx cap open android
```

Then rebuild the APK in Android Studio.

## Troubleshooting

### "SDK location not found"
- Open `android/local.properties`
- Add: `sdk.dir=/path/to/Android/sdk`
- On Mac: `sdk.dir=/Users/YOUR_USERNAME/Library/Android/sdk`
- On Windows: `sdk.dir=C:\\Users\\YOUR_USERNAME\\AppData\\Local\\Android\\Sdk`

### Build fails with Gradle errors
```bash
cd android
./gradlew clean
cd ..
npx cap sync android
```

### App crashes on launch
- Check Android Studio Logcat for errors
- Ensure all dependencies are installed: `npm install`
- Rebuild: `npm run build && npx cap sync android`

## Publishing to Google Play Store

1. Generate a signed release APK (see Step 5 Option B)
2. Create a developer account at https://play.google.com/console
3. Create a new app listing
4. Upload the signed APK or AAB (Android App Bundle)
5. Fill in app details, screenshots, and description
6. Submit for review

## Additional Resources

- [Capacitor Android Documentation](https://capacitorjs.com/docs/android)
- [Android App Signing](https://developer.android.com/studio/publish/app-signing)
- [Google Play Console](https://play.google.com/console)

## Notes

- The `android/` folder is in `.gitignore` - regenerate it locally with `npx cap add android`
- All booking data is stored in browser localStorage (persists between app sessions)
- The app works offline after first load
- Minimum Android version: Android 5.0 (API 21)
- Target Android version: Latest (API 34)
