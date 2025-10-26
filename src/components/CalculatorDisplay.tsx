import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Surface, Text, useTheme} from 'react-native-paper';

type Props = {
  expression: string;
  result: string;
};

const CalculatorDisplay: React.FC<Props> = ({expression, result}) => {
  const theme = useTheme();

  // Create accessible label that reads the full calculation
  const accessibilityLabel = expression
    ? `Expression: ${expression}, Result: ${result}`
    : `Result: ${result}`;

  return (
    <Surface
      style={[styles.wrapper, {backgroundColor: theme.colors.surfaceVariant}]}
      elevation={1}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel}
      accessibilityLiveRegion="polite"
    >
      <View>
        <Text
          variant="bodyLarge"
          style={styles.expression}
          numberOfLines={1}
          accessible={false}
        >
          {expression || ' '}
        </Text>
        <Text
          variant="displayMedium"
          style={styles.result}
          numberOfLines={1}
          accessible={false}
        >
          {result}
        </Text>
      </View>
    </Surface>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  expression: {
    opacity: 0.7,
  },
  result: {
    fontWeight: '600',
  },
});

export default CalculatorDisplay;
