# Accessibility Guidelines for SmartCalc Plus

## Overview

SmartCalc Plus implements comprehensive accessibility features to ensure all users can effectively use the calculator app, including those using screen readers or other assistive technologies.

## Implemented Features

### 1. Screen Reader Support

#### Calculator Display

- **Live Region**: The calculator display uses `accessibilityLiveRegion="polite"` to announce changes in the calculation as they happen
- **Descriptive Labels**: Both expression and result are announced together (e.g., "Expression: 5+3, Result: 8")
- **Role Assignment**: Properly labeled as "text" role for screen readers

#### Calculator Keypad

- **Descriptive Labels**: Each button has a clear accessibility label:
  - Numbers: "Number 1", "Number 2", etc.
  - Operators: "Add", "Subtract", "Multiply", "Divide"
  - Functions: "Clear All", "Clear Entry", "Equals", "Percentage", "Toggle Sign"
  - Memory: "Memory Clear", "Memory Recall", "Memory Add", "Memory Subtract"
- **Helpful Hints**: Each button includes an accessibility hint explaining its function:
  - Example: "Equals" button has hint "Calculates and displays the result"
  - Example: "Clear All" has hint "Clears all input and resets calculator"

- **Role Assignment**: All buttons are properly marked with `accessibilityRole="button"`

#### History

- **Item Descriptions**: Each history entry provides complete context:
  - Format: "Calculation: 5+3 equals 8, performed at [timestamp]"
  - Includes expression, result, and timestamp
- **Action Hints**:
  - Card: "Double tap to reuse this calculation"
  - Delete button: "Double tap to remove this calculation from history"

### 2. Contrast Ratios

The app uses Material Design 3 color system which ensures:

- **Minimum 4.5:1 contrast** for normal text
- **Minimum 3:1 contrast** for large text and UI components
- Dynamic theme support (light/dark) with appropriate contrast adjustments

#### High Contrast Elements

- Primary action buttons (Equals) use high contrast color combinations
- Error states (Clear button) use distinct colors with proper contrast
- All text uses theme-aware colors ensuring readability in both light and dark modes

### 3. Touch Targets

All interactive elements meet minimum touch target size:

- **Minimum 44x44pt** for all buttons
- Adequate spacing between buttons (12pt) to prevent accidental touches
- Larger touch areas for primary actions

### 4. Focus Management

- Proper focus order following natural reading flow (left-to-right, top-to-bottom)
- No keyboard traps
- Clear visual focus indicators (provided by React Native Paper)

## Testing Recommendations

### iOS Testing

1. Enable VoiceOver: Settings > Accessibility > VoiceOver
2. Navigate using:
   - Swipe right/left to move between elements
   - Double-tap to activate
   - Three-finger swipe to scroll

3. Test scenarios:
   - Perform basic calculation and verify announcements
   - Navigate through keypad buttons
   - Access history and reuse calculations
   - Toggle between light/dark themes

### Android Testing

1. Enable TalkBack: Settings > Accessibility > TalkBack
2. Navigate using:
   - Swipe right/left to move between elements
   - Double-tap to activate
   - Two-finger swipe to scroll

3. Test scenarios (same as iOS)

### Color Contrast Testing

1. Test with system dark mode enabled
2. Test with high contrast settings enabled
3. Use color blindness simulators to verify usability
4. Verify all states: normal, pressed, disabled, error

## Best Practices Implemented

1. ✅ **Descriptive Labels**: All interactive elements have meaningful labels
2. ✅ **Live Regions**: Dynamic content changes are announced
3. ✅ **Logical Structure**: Proper heading hierarchy and semantic structure
4. ✅ **Focus Order**: Natural and logical navigation flow
5. ✅ **Touch Targets**: Minimum 44x44pt size for all interactive elements
6. ✅ **Color Contrast**: WCAG AA compliant contrast ratios
7. ✅ **Text Scaling**: Supports dynamic type sizes
8. ✅ **Redundant Cues**: Not relying solely on color to convey information

## Future Enhancements

- [ ] Haptic feedback for button presses
- [ ] Voice input for calculations
- [ ] High contrast theme option
- [ ] Custom font size settings
- [ ] Reduce motion option for animations
- [ ] Screen reader shortcuts for common actions

## Resources

- [React Native Accessibility Docs](https://reactnative.dev/docs/accessibility)
- [Material Design Accessibility](https://m3.material.io/foundations/accessible-design/overview)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [iOS Accessibility](https://developer.apple.com/accessibility/)
- [Android Accessibility](https://developer.android.com/guide/topics/ui/accessibility)
