# User Authentication App (React Native + Context API)

A complete React Native authentication app built with Expo, React Navigation, and React Context API.

## Features

- Authentication context with global auth state
- `login`, `signup`, and `logout` methods in context
- Login screen with validations:
  - Invalid email format
  - Missing password
  - Incorrect credentials
- Signup screen with validations:
  - Missing name
  - Invalid email format
  - Password length less than 6
  - Duplicate account check
- Home screen showing current user `name` and `email`
- Navigation between Login, Signup, and Home
- Auth persistence using AsyncStorage
- Password visibility toggle on login and signup

## Tech Stack

- React Native (Expo) - runs on iOS, Android, and Web
- TypeScript
- React Context API
- React Navigation (Native Stack)
- AsyncStorage

## Project Structure

- `App.tsx` - app entry with providers and navigation container
- `src/context/AuthContext.tsx` - auth state and actions
- `src/navigation/RootNavigator.tsx` - auth flow and app flow routing
- `src/screens/LoginScreen.tsx` - login UI + validation
- `src/screens/SignupScreen.tsx` - signup UI + validation
- `src/screens/HomeScreen.tsx` - authenticated home UI
- `src/components/FormInput.tsx` - reusable input component
- `src/components/PrimaryButton.tsx` - reusable button component
- `src/utils/validators.ts` - validation helpers

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start Expo:

```bash
npm run start
```

3. Run on iOS mobile device/simulator (requires Xcode installed on macOS):

```bash
npx expo run:ios --device "iPhone 17 Pro"
```

4. Run on Android:

```bash
npx expo run:android
```

5. Run in a web browser:

```bash
npm run web
```

6. You can also run from Expo Dev Server:

- Press `i` for iOS simulator (macOS + Xcode)
- Press `a` for Android emulator
- Press `w` for web browser
- Or scan the QR code with Expo Go

## Demo Flow

1. Open app -> Login screen appears.
2. Tap `Go to Signup`.
3. Create account with valid details.
4. Redirects to Home screen showing user info.
5. Tap `Logout` to return to Login screen.
6. Close and reopen app to verify persisted login state.

## Notes

- This app uses local mock user storage via AsyncStorage for assignment purposes.
- For production, use a secure backend and encrypted token/session handling.
