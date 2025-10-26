# CI/CD Pipeline Documentation

## Overview

SmartCalc Plus uses GitHub Actions for continuous integration and deployment. The pipeline ensures code quality, runs tests, and automates builds.

## Workflows

### 1. CI Workflow (`.github/workflows/ci.yml`)

Triggers on:

- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

#### Jobs

##### Lint and Test

- **Environment**: Ubuntu latest
- **Steps**:
  1. Checkout code
  2. Setup Node.js 20 with Yarn cache
  3. Install dependencies with frozen lockfile
  4. Run ESLint for code quality
  5. Run TypeScript type checking
  6. Run Jest tests with coverage
  7. Upload coverage to Codecov

##### Android Build

- **Environment**: Ubuntu latest
- **Depends on**: Lint and Test
- **Steps**:
  1. Checkout code
  2. Setup Node.js, Java 17, and Android SDK
  3. Install dependencies
  4. Cache Gradle dependencies
  5. Build debug APK
  6. Upload APK as artifact (7-day retention)

##### iOS Build

- **Environment**: macOS latest
- **Depends on**: Lint and Test
- **Steps**:
  1. Checkout code
  2. Setup Node.js and Ruby
  3. Install dependencies
  4. Install CocoaPods
  5. Build iOS app for simulator

##### Dependency Check

- **Environment**: Ubuntu latest
- **Steps**:
  1. Checkout code
  2. Setup Node.js
  3. Run yarn audit for vulnerabilities
  4. Check for outdated packages

### 2. Release Workflow (`.github/workflows/release.yml`)

Triggers on:

- Push of version tags (e.g., `v1.0.0`, `v1.2.3`)

#### Jobs

##### Create Release

- Creates a GitHub release as a draft
- Extracts version from tag
- Provides template for release notes

##### Build Android Release

- Builds release APK
- Signs APK if keystore secrets are configured
- Uploads signed APK to release (90-day retention)

## Required Secrets

### For Release Signing (Optional)

Configure these in GitHub repository settings under Secrets and variables > Actions:

- `ANDROID_KEYSTORE_BASE64`: Base64-encoded keystore file
- `ANDROID_KEY_ALIAS`: Key alias for signing
- `ANDROID_KEYSTORE_PASSWORD`: Keystore password
- `ANDROID_KEY_PASSWORD`: Key password

### For Code Coverage (Optional)

- `CODECOV_TOKEN`: Token for uploading coverage to Codecov

## Setting Up Release Signing

### Generate Keystore

```bash
keytool -genkey -v -keystore release.keystore -alias smartcalc-key -keyalg RSA -keysize 2048 -validity 10000
```

### Encode Keystore to Base64

```bash
# On macOS/Linux
base64 release.keystore | pbcopy

# On Windows
certutil -encode release.keystore release.keystore.base64
```

### Configure in GitHub

1. Go to repository Settings > Secrets and variables > Actions
2. Add new repository secret
3. Paste the base64-encoded keystore

## Local Testing

### Run Linting

```bash
yarn lint
```

### Run Type Check

```bash
npx tsc --noEmit
```

### Run Tests

```bash
# Run all tests
yarn test

# Run with coverage
yarn test:coverage

# Run in watch mode
yarn test:watch
```

### Build Android

```bash
cd android
./gradlew assembleDebug
```

### Build iOS

```bash
cd ios
pod install
xcodebuild -workspace CalCopy.xcworkspace \
  -scheme CalCopy \
  -configuration Debug \
  -sdk iphonesimulator \
  build
```

## Coverage Reports

Coverage reports are generated in the `coverage/` directory after running tests with the `--coverage` flag.

### View Coverage Locally

```bash
yarn test:coverage
# Open coverage/lcov-report/index.html in a browser
```

### Coverage Thresholds

Configured in `jest.config.js`:

- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

## Troubleshooting

### CI Fails on Test Step

- Ensure all tests pass locally first
- Check for failing tests in CI logs
- Verify test files are not using any local-only configurations

### Android Build Fails

- Check Java version (must be 17)
- Verify Android SDK components are installed
- Review Gradle build logs for specific errors

### iOS Build Fails

- Ensure Xcode is compatible with React Native version
- Verify all CocoaPods dependencies are installed
- Check for scheme name mismatches

### Dependency Audit Fails

- Review security vulnerabilities
- Update vulnerable packages when possible
- For unfixable vulnerabilities, document reasons in PR

## Best Practices

1. **Always run tests locally** before pushing
2. **Keep dependencies up to date** regularly
3. **Review CI logs** for warnings even if build passes
4. **Add tests** for new features
5. **Update documentation** when changing CI configuration
6. **Use draft PRs** for work in progress to avoid triggering unnecessary builds

## Release Process

### Creating a Release

1. **Update version** in `package.json` and `app.json`
2. **Update CHANGELOG.md** with release notes
3. **Commit changes**:
   ```bash
   git add .
   git commit -m "chore: bump version to 1.2.3"
   ```
4. **Create and push tag**:
   ```bash
   git tag v1.2.3
   git push origin v1.2.3
   ```
5. **Monitor the release workflow** in GitHub Actions
6. **Edit the draft release** with detailed notes
7. **Publish the release** when ready

### Version Numbering

Follow Semantic Versioning (SemVer):

- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

Example: `v1.2.3` = Major 1, Minor 2, Patch 3

## Monitoring

- **GitHub Actions**: Check workflow runs under the Actions tab
- **Coverage**: Monitor coverage trends on Codecov
- **Dependencies**: Review Dependabot alerts regularly

## Future Enhancements

- [ ] Add E2E tests with Detox
- [ ] Implement automated screenshot testing
- [ ] Add performance benchmarking
- [ ] Set up automated changelog generation
- [ ] Add deployment to Google Play Store
- [ ] Add deployment to Apple App Store (TestFlight)
- [ ] Implement automatic version bumping
- [ ] Add Slack/Discord notifications for build status
