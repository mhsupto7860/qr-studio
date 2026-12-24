# QR Studio for Android

This folder contains a native Android WebView wrapper for the existing QR Studio static app.
The complete web app and QR encoder are bundled in `app/src/main/assets`, so QR generation and exports work without an internet connection.

## Build
Requires JDK 17 and Gradle 8.9:

```sh
gradle --no-daemon assembleDebug
```

APK output: `app/build/outputs/apk/debug/app-debug.apk`.

The GitHub Actions workflow `.github/workflows/android-apk.yml` builds the debug APK on changes to this folder and uploads it as a workflow artifact.
