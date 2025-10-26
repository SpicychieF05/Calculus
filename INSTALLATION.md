# Quick Start - New Features Installation

This guide will help you install and set up the newly implemented features for SmartCalc Plus.

## Prerequisites

- Node.js 20+
- Yarn package manager
- Java JDK 17+ (for Android)
- Android Studio with SDK (for Android)
- Xcode (for iOS, macOS only)

## Installation Steps

### 1. Install Dependencies

```bash
# Navigate to project directory
cd Calculator-app

# Install all dependencies (includes new testing libraries)
yarn install
```

### 2. Install NetInfo for Offline Support (Android)

The NetInfo library requires native linking. For React Native 0.60+, it's automatic, but you may need to rebuild:

```bash
# For Android
cd android
./gradlew clean
cd ..
npx react-native run-android

# For iOS
cd ios
pod install
cd ..
npx react-native run-ios
```

### 3. Verify Installation

Run the test suite to ensure everything is set up correctly:

```bash
# Run all tests
yarn test

# If successful, you should see:
# Tests: X passed, X total
# Snapshots: X total
# Time: ~Xs
```

## Feature Verification

### ✅ Testing Framework

Verify Jest and React Native Testing Library are working:

```bash
yarn test mathUtils
```

Expected: All math utility tests pass ✓

### ✅ Offline Caching

1. Start the app
2. Navigate to Currency Converter
3. Convert some currencies (requires internet)
4. Turn off internet/enable airplane mode
5. Try converting again - should use cached rates

### ✅ Accessibility

Test screen reader support:

**iOS:**

1. Settings > Accessibility > VoiceOver > Enable
2. Open SmartCalc Plus
3. Navigate through calculator buttons
4. Verify each button is properly announced

**Android:**

1. Settings > Accessibility > TalkBack > Enable
2. Open SmartCalc Plus
3. Navigate through calculator buttons
4. Verify each button is properly announced

### ✅ CI Pipeline

The CI pipeline runs automatically on GitHub when you push code. To test locally:

```bash
# Lint check
yarn lint

# Type check
npx tsc --noEmit

# Full test suite
yarn test
```

## Troubleshooting

### Issue: Tests fail with module not found errors

**Solution:**

```bash
yarn jest --clearCache
yarn install
```

### Issue: NetInfo not working on Android

**Solution:**

```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Issue: Tests are slow

**Solution:**

```bash
yarn test --maxWorkers=2
```

### Issue: iOS pod install fails

**Solution:**

```bash
cd ios
pod deintegrate
pod install
cd ..
```

## Quick Reference

### Test Commands

```bash
yarn test              # Run all tests
yarn test:watch        # Run in watch mode
yarn test:coverage     # Run with coverage report
yarn test mathUtils    # Run specific test file
```

### Build Commands

```bash
# Android
cd android && ./gradlew assembleDebug

# iOS
cd ios && xcodebuild -workspace CalCopy.xcworkspace \
  -scheme CalCopy -configuration Debug build
```

### CI Commands

```bash
yarn lint              # Run linting
npx tsc --noEmit       # Type checking
yarn test --coverage   # Tests with coverage
```

## What's New

### 1. Testing (150+ tests added)

- Unit tests for math and conversion utilities
- Store tests for state management
- Integration tests for user workflows
- Coverage reporting with 70% threshold

### 2. Offline Support

- 24-hour currency rate caching
- Network status monitoring
- Offline indicator banner
- Graceful fallback to cached data

### 3. Accessibility

- Screen reader labels for all buttons
- Accessibility hints for user guidance
- Live regions for dynamic updates
- WCAG AA compliant contrast ratios

### 4. CI/CD Pipeline

- Automated testing on every PR
- Android and iOS build verification
- Release automation with tags
- Security dependency audits

## Documentation

For detailed information, see:

- **TESTING.md** - Complete testing guide
- **ACCESSIBILITY.md** - Accessibility features and testing
- **CI_CD.md** - CI/CD pipeline documentation
- **IMPLEMENTATION_SUMMARY.md** - Full implementation details

## Need Help?

1. Check the relevant documentation file
2. Review test examples in `src/**/__tests__/`
3. Check GitHub Actions logs for CI issues
4. Refer to [React Native docs](https://reactnative.dev)

## Next Steps

1. ✅ Run `yarn install`
2. ✅ Run `yarn test` to verify setup
3. ✅ Review TESTING.md for writing tests
4. ✅ Review ACCESSIBILITY.md for accessibility guidelines
5. ✅ Push code to trigger CI pipeline
6. ✅ Create a test PR to see CI in action

---

**Installation Date:** October 26, 2025  
**Version:** 1.0.0  
**Status:** ✅ All features operational
