# SmartCalc Plus

SmartCalc Plus is a Material You inspired calculator and conversion toolkit built with React Native and TypeScript. The MVP delivers a classic calculator experience alongside currency, age, temperature, and length converters with light/dark theming, offline support, comprehensive testing, and full accessibility features.

## 🎉 Latest Updates

- ✅ **Testing Suite**: 150+ unit and integration tests with Jest
- ✅ **Offline Support**: 24-hour currency cache with network awareness
- ✅ **Accessibility**: WCAG AA compliant with full screen reader support
- ✅ **CI/CD Pipeline**: Automated testing and release workflow

## Getting started

```bash
# install dependencies
yarn install

# start Metro bundler
yarn start

# run on Android emulator or device
yarn android

# run on iOS simulator (macOS only)
yarn ios

# run tests
yarn test

# run tests with coverage
yarn test:coverage
```

> ℹ️ Make sure you have the React Native CLI prerequisites installed for your platform. See the [React Native environment setup guide](https://reactnative.dev/docs/environment-setup) and choose the "React Native CLI" workflow.

## Key Features

### Calculator

- Standard arithmetic operations with memory functions
- Expression history with reuse capability
- Percentage and sign toggle operations
- Error handling for invalid expressions

### Converters

- **Currency**: Real-time rates with offline caching
- **Temperature**: Celsius, Fahrenheit, Kelvin
- **Length**: mm, cm, m, km conversions
- **Age**: Precise age calculation from birth date

### Accessibility

- Full screen reader support (VoiceOver/TalkBack)
- Descriptive labels and hints for all interactions
- WCAG 2.1 AA compliant contrast ratios
- Live regions for dynamic content updates

### Offline Support

- 24-hour currency rate caching
- Network status monitoring
- Graceful degradation when offline
- Visual offline indicators

## Key tech

- React Native 0.75 with TypeScript
- React Navigation v7 (stack + bottom tabs + top tabs)
- React Native Paper (Material 3 theming)
- Zustand store with AsyncStorage persistence
- React Query + Axios for currency data
- Jest + React Native Testing Library (testing)
- React Native Vector Icons for tab and action icons

## Project structure

```
src/
  App.tsx               # Root providers and theming
  navigation/           # Stack + tab navigators
  components/           # Reusable Material components
  screens/              # Feature screens (calculator, converters, etc.)
  store/                # Zustand store slices with persistence
  services/             # Currency API with offline support
  utils/                # Math helpers and conversion logic
  hooks/                # Theming, error handling, network status
  theme/                # Light/dark theme tokens
  __tests__/            # Unit and integration tests
```

## Testing

The project includes comprehensive test coverage:

```bash
# Run all tests
yarn test

# Run in watch mode
yarn test:watch

# Run with coverage report
yarn test:coverage

# Run specific test file
yarn test mathUtils
```

**Coverage targets**: 70% minimum for branches, functions, lines, and statements

See [TESTING.md](./TESTING.md) for detailed testing documentation.

## Accessibility

SmartCalc Plus is fully accessible with:

- Screen reader labels for all interactive elements
- Accessibility hints for user guidance
- Live regions for calculation updates
- High contrast color schemes

See [ACCESSIBILITY.md](./ACCESSIBILITY.md) for testing procedures and guidelines.

## CI/CD

Automated workflows using GitHub Actions:

- Lint and type checking on every PR
- Automated test execution with coverage
- Android and iOS build verification
- Release automation with version tags
- Security dependency audits

See [CI_CD.md](./CI_CD.md) for pipeline documentation.

## Documentation

- **[TESTING.md](./TESTING.md)** - Complete testing guide and patterns
- **[ACCESSIBILITY.md](./ACCESSIBILITY.md)** - Accessibility features and testing
- **[CI_CD.md](./CI_CD.md)** - CI/CD pipeline and release process
- **[INSTALLATION.md](./INSTALLATION.md)** - Quick start for new features
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Full implementation details
- **[summary.md](./summary.md)** - Original project summary

## Scripts

```bash
# Development
yarn start              # Start Metro bundler
yarn android            # Run on Android
yarn ios                # Run on iOS

# Testing
yarn test               # Run all tests
yarn test:watch         # Run tests in watch mode
yarn test:coverage      # Generate coverage report

# Code Quality
yarn lint               # Run ESLint
npx tsc --noEmit        # Type check without emitting files
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Write tests for your changes
4. Ensure all tests pass (`yarn test`)
5. Ensure code quality (`yarn lint`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

Please use the provided PR template and ensure all CI checks pass.

## License

This project is licensed under the MIT License.

## Acknowledgments

- React Native community
- Material Design 3 guidelines
- Contributors and testers
