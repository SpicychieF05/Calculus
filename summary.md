# SmartCalc Plus — Project Summary

## Overview

SmartCalc Plus is a React Native calculator app with multiple converters and persistent history. Designed for mobile (Android-first), it includes theming, state persistence and modern navigation.

## Key Features

- Calculator with standard operations and memory controls (`MC`, `MR`, `M+`, `M-`)
- Converters: currency, age, temperature, length
- Calculation history (persisted)
- Light/dark theme toggle
- Splash screen

## Tech Stack

- React Native 0.75.1
- TypeScript
- Zustand (state management)
- React Navigation 7 (Stack, Bottom Tabs, Top Tabs)
- React Native Paper (Material 3)
- React Query + Axios (networking)
- AsyncStorage (persistence)

## Project Structure

- `src/screens/` — feature screens (Calculator, Converters, History, Settings)
- `src/components/` — reusable UI components
- `src/navigation/` — app navigation (stacks and tabs)
- `src/store/` — Zustand stores
- `src/utils/` — math and conversion helpers
- `src/hooks/` — theming and error handling hooks

## Setup & Run (Android)

1. Install Java JDK 17+
2. Install Android Studio and SDK
3. Set environment variables:
   - `JAVA_HOME`
   - `ANDROID_HOME`
4. Create an Android Virtual Device (AVD)
5. Run:
   - `yarn install`
   - `npx react-native run-android`

Alternative: convert to Expo and use Expo Go for faster prototyping.

## Development Notes

- Persist history and theme via AsyncStorage; surface state through Zustand.
- Use React Query for currency rates with Axios; cache and refresh strategy recommended.
- Keep unit conversions centralized in `src/utils/` for testability.

## Roadmap / Next Steps

- ✅ Add unit/integration tests (Jest + React Native Testing Library)
- ✅ Offline caching for currency rates (enhanced with 24-hour fallback)
- ✅ Accessibility improvements (screen reader labels, contrast, WCAG AA compliant)
- ✅ CI pipeline and release automation (GitHub Actions)
- 🔄 E2E testing with Detox (future enhancement)
- 🔄 Performance monitoring and optimization
- 🔄 Automated Play Store / App Store deployment

## Location

File: `D:\My-Projects\Calculator-app\summary.md`
