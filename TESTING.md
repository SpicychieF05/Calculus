# Testing Guide for SmartCalc Plus

## Overview

SmartCalc Plus uses Jest and React Native Testing Library for comprehensive unit and integration testing. This guide covers how to write, run, and maintain tests.

## Test Structure

```
src/
├── utils/
│   ├── __tests__/
│   │   ├── mathUtils.test.ts
│   │   └── conversionUtils.test.ts
├── store/
│   └── __tests__/
│       └── useAppStore.test.ts
└── screens/
    └── Calculator/
        └── __tests__/
            └── CalculatorScreen.test.tsx
```

## Running Tests

### All Tests

```bash
yarn test
```

### Watch Mode (for development)

```bash
yarn test:watch
```

### With Coverage Report

```bash
yarn test:coverage
```

### Single Test File

```bash
yarn test mathUtils
```

### Verbose Output

```bash
yarn test --verbose
```

## Test Types

### 1. Unit Tests

Test individual functions and utilities in isolation.

**Example: `mathUtils.test.ts`**

```typescript
import { evaluateExpression, formatResult } from "../mathUtils";

describe("mathUtils", () => {
  describe("evaluateExpression", () => {
    it("should evaluate simple addition", () => {
      expect(evaluateExpression("5+3")).toBe(8);
    });
  });
});
```

**Coverage:**

- `src/utils/mathUtils.ts` - Math operations and formatting
- `src/utils/conversionUtils.ts` - Temperature, length, age conversions

### 2. Store Tests

Test Zustand store logic and state management.

**Example: `useAppStore.test.ts`**

```typescript
import { renderHook, act } from "@testing-library/react-native";
import { useAppStore } from "../useAppStore";

describe("useAppStore", () => {
  it("should append input to expression", () => {
    const { result } = renderHook(() => useAppStore());

    act(() => {
      result.current.appendInput("5");
    });

    expect(result.current.expression).toBe("5");
  });
});
```

**Coverage:**

- Calculator operations (append, evaluate, clear)
- Memory operations (MC, MR, M+, M-)
- History management (add, remove, clear)
- Currency cache management

### 3. Integration Tests

Test complete user workflows and component interactions.

**Example: `CalculatorScreen.test.tsx`**

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import CalculatorScreen from '../CalculatorScreen';

describe('CalculatorScreen', () => {
  it('should perform simple addition', async () => {
    const { getByText } = render(<CalculatorScreen />);

    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));

    // Verify result
  });
});
```

**Coverage:**

- Complete calculation workflows
- Navigation between screens
- Error handling
- Memory operations
- History interactions

## Test Configuration

### Jest Configuration (`jest.config.js`)

```javascript
module.exports = {
  preset: "react-native",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  transformIgnorePatterns: [
    "node_modules/(?!(react-native|@react-native|...)/)",
  ],
  moduleNameMapper: {
    "^@utils/(.*)$": "<rootDir>/src/utils/$1",
    // ... other path aliases
  },
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};
```

### Setup File (`jest.setup.js`)

Mocks for commonly used modules:

- AsyncStorage
- React Native animations
- Vector icons
- Fetch API

## Writing Tests

### Best Practices

1. **Test Behavior, Not Implementation**

   ```typescript
   // Good - tests user-facing behavior
   it("should display result after calculation", () => {
     // ... test implementation
   });

   // Bad - tests internal implementation
   it("should call evaluateExpression function", () => {
     // ... test implementation
   });
   ```

2. **Use Descriptive Test Names**

   ```typescript
   // Good
   it("should handle division by zero gracefully", () => {});

   // Bad
   it("test division", () => {});
   ```

3. **Arrange-Act-Assert Pattern**

   ```typescript
   it("should clear expression when AC is pressed", () => {
     // Arrange
     const { result } = renderHook(() => useAppStore());
     act(() => result.current.appendInput("5"));

     // Act
     act(() => result.current.clearAll());

     // Assert
     expect(result.current.expression).toBe("");
   });
   ```

4. **Test Edge Cases**
   - Empty inputs
   - Null/undefined values
   - Boundary conditions
   - Error states
   - Maximum/minimum values

5. **Clean Up After Tests**
   ```typescript
   beforeEach(() => {
     // Reset state
     const store = useAppStore.getState();
     store.clearAll();
   });
   ```

### Common Testing Patterns

#### Testing Async Operations

```typescript
it("should fetch currency rates", async () => {
  const { result, waitFor } = renderHook(() =>
    useCurrencyRates("USD", ["EUR"])
  );

  await waitFor(() => {
    expect(result.current.data).toBeDefined();
  });
});
```

#### Testing User Interactions

```typescript
it('should navigate to history on button press', () => {
  const mockNavigate = jest.fn();
  const { getByLabelText } = render(<Screen />);

  fireEvent.press(getByLabelText('history'));

  expect(mockNavigate).toHaveBeenCalledWith('History');
});
```

#### Testing Error States

```typescript
it("should display error for invalid expression", () => {
  const { result } = renderHook(() => useAppStore());

  act(() => {
    result.current.appendInput("5++3");
    result.current.evaluate();
  });

  expect(result.current.result).toBe("Error");
});
```

## Coverage Analysis

### Viewing Coverage Reports

After running `yarn test:coverage`, open:

```
coverage/lcov-report/index.html
```

### Understanding Coverage Metrics

- **Statements**: % of executable statements run
- **Branches**: % of conditional branches taken
- **Functions**: % of functions called
- **Lines**: % of lines executed

### Coverage Goals

Current thresholds (70% minimum):

- ✅ Branches: 70%
- ✅ Functions: 70%
- ✅ Lines: 70%
- ✅ Statements: 70%

### What to Test

**High Priority:**

- Business logic (calculations, conversions)
- State management
- Error handling
- Critical user flows

**Medium Priority:**

- UI components with logic
- Navigation flows
- Data transformations

**Low Priority:**

- Simple presentational components
- Type definitions
- Configuration files

### What Not to Test

- Third-party library internals
- React Native core functionality
- Simple getters/setters without logic
- Mocked implementations

## Debugging Tests

### Run Single Test in Debug Mode

```bash
node --inspect-brk node_modules/.bin/jest --runInBand mathUtils
```

### Add Debug Breakpoints

```typescript
it("should calculate correctly", () => {
  debugger; // Add this line
  const result = evaluateExpression("5+3");
  expect(result).toBe(8);
});
```

### Use `console.log` for Quick Debugging

```typescript
it("should update state", () => {
  const { result } = renderHook(() => useAppStore());
  console.log("Initial state:", result.current);
  // ... rest of test
});
```

### Check Test Output

```bash
yarn test --verbose --no-coverage
```

## Mocking

### Mocking AsyncStorage

Already configured in `jest.setup.js`:

```javascript
jest.mock("@react-native-async-storage/async-storage", () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  // ... other methods
}));
```

### Mocking Navigation

```typescript
const mockNavigate = jest.fn();
jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useNavigation: () => ({ navigate: mockNavigate }),
}));
```

### Mocking API Calls

```typescript
jest.mock("@services/currencyApi", () => ({
  useCurrencyRates: jest.fn(() => ({
    data: { base: "USD", rates: { EUR: 0.85 } },
    isLoading: false,
    error: null,
  })),
}));
```

## Continuous Integration

Tests run automatically on:

- Every push to `main` or `develop`
- Every pull request
- Before Android/iOS builds

See [CI_CD.md](./CI_CD.md) for CI configuration details.

## Troubleshooting

### Tests Fail Locally But Pass in CI

- Clear Jest cache: `yarn jest --clearCache`
- Ensure all dependencies are installed
- Check for environment-specific code

### Tests Are Slow

- Use `--maxWorkers=2` for faster execution
- Mock expensive operations
- Avoid unnecessary async operations

### Snapshot Tests Failing

- Review snapshot diff carefully
- Update if change is intentional: `yarn test -u`

### Import Errors

- Check module name mapper in `jest.config.js`
- Verify path aliases match `tsconfig.json`

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [React Testing Examples](https://react-testing-examples.com/)

## Contributing

When adding new features:

1. Write tests first (TDD approach recommended)
2. Ensure all tests pass
3. Maintain coverage above thresholds
4. Add tests to cover edge cases
5. Update this guide if adding new patterns
