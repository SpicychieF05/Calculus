# SmartCalc Plus

SmartCalc Plus is a Material You inspired calculator and conversion toolkit built with React Native and TypeScript. The MVP delivers a classic calculator experience alongside currency, age, temperature, and length converters with light/dark theming and local persistence.

## Getting started

```bash
# install dependencies
npm install

# start Metro bundler
npm start

# run on Android emulator or device
npm run android

# run on iOS simulator (macOS only)
npm run ios
```

> ℹ️ Make sure you have the React Native CLI prerequisites installed for your platform. See the [React Native environment setup guide](https://reactnative.dev/docs/environment-setup) and choose the "React Native CLI" workflow.

## Key tech

- React Native 0.75 with TypeScript
- React Navigation v7 (stack + bottom tabs + top tabs)
- React Native Paper (Material 3 theming)
- Zustand store with AsyncStorage persistence
- React Query + Axios for currency data
- React Native Vector Icons for tab and action icons

## Project structure

```
src/
  App.tsx               # Root providers and theming
  navigation/           # Stack + tab navigators
  components/           # Reusable Material components
  screens/              # Feature screens (calculator, converters, etc.)
  store/                # Zustand store slices
  services/             # Currency API integration
  utils/                # Math helpers and conversion logic
  hooks/                # Theming and error helpers
  theme/                # Light/dark theme tokens
```

## Next steps

- Wire the currency converter to a real API key (if required) and add more currencies.
- Add unit tests around math utilities and store reducers.
- Polish animations with Reanimated for transitions and button feedback.
- Extend history to support filters and export.
- Connect Firebase Analytics (or alternative) for telemetry once ready.
