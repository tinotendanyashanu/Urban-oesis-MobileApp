# How to Build an APK for Android

Since I am an AI, I cannot directly generate and send you a binary file (APK). However, you can easily build it yourself using **EAS Build** (Expo Application Services).

## Prerequisites
1.  **Expo Account**: You need an account at [expo.dev](https://expo.dev/signup).
2.  **EAS CLI**: You need the Expo Application Services CLI tool.

## Step-by-Step Guide

### 1. Install EAS CLI
Run the following command in your terminal:
```bash
npm install -g eas-cli
```
*Note: If you get permission errors, try running as Administrator.*

### 2. Login to Expo
Log in to your Expo account:
```bash
eas login
```
*Follow the instructions in the terminal to log in.*

### 3. Configure the Build
Initialize the build configuration:
```bash
eas build:configure
```
- When asked "Which platforms would you like to configure for EAS Build?", select **Android** (or All).
- This will create an `eas.json` file in your project.

### 4. Adjust Configuration for APK (Optional)
By default, EAS builds an "AAB" (App Bundle) for the Play Store. If you want a testable **APK** file that you can install directly on your phone, open `eas.json` and update the `preview` profile (or add one):

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {}
  }
}
```

### 5. Run the Build
Now, create your build:
```bash
eas build -p android --profile preview
```
- This will upload your code to Expo's servers.
- The build process usually takes 10-20 minutes.
- Once finished, it will provide a **Download Link** or a **QR Code** to install the APK directly on your device.

## Troubleshooting
- **Gradle Errors**: If you see errors related to Gradle, ensure your Android project files are clean. Usually, EAS handles this for you since you are using a managed workflow.
- **credentials**: EAS might ask to set up a Keystore. You can let it "Generate a new keystore" for you automatically.
