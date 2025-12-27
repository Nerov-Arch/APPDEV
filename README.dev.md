# Fitness Recommender (Expo + React Native + TypeScript)

This workspace contains a minimal TypeScript `App.tsx` example and setup instructions to create an Expo + React Native project that implements:
- Medical-condition based exercise filtering (asthma, heart problems)
- Simple calorie tracking and recommendations
- Clean native UI using `StyleSheet`

Quick steps to create your environment

1. Install Node.js (v16+ recommended) and ensure `npx` is available.
2. Create a new Expo TypeScript app (recommended command):

```bash
npx create-expo-app my-fitness-app --template expo-template-blank-typescript
cd my-fitness-app
code .
```

3. Replace the generated `App.tsx` (or `src/App.tsx`) with the example in this repo: copy the file from `src/App.tsx` in this workspace into your new project's `src/App.tsx` (or root `App.tsx` if you prefer).

4. Start the dev server:

```bash
# from your project folder
npm install
npx expo start
```

5. Android device
- Install **Expo Go** from Google Play Store.
- USB debugging (recommended): enable Developer Options and USB debugging on device.
- With USB debugging connected, run `npx expo start` and press `a` to open on a connected Android device or emulator. If the QR code fails, USB debugging usually works reliably.

Troubleshooting and tips
- If QR scanning doesn't connect, try `npx expo start --tunnel` or use `adb reverse` (for bare RN) to forward ports.
- Use `npx expo start` and open the project from the Expo Go app on device.

Files included here
- `README.md` (this file)
- `src/App.tsx` — minimal TypeScript React Native app example implementing the required logic.

Next steps I can do for you
- Copy `src/App.tsx` into a freshly created Expo app in this workspace.
- Add more screens, persistent storage, or MySQL/PHPMyAdmin integration instructions.
