import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, useTheme} from 'react-native-paper';

type Props = {
  onPress: (value: string) => void;
};

type LayoutRow = Array<string | null>;

const layout: LayoutRow[] = [
  ['MC', 'MR', 'M+', 'M-', 'AC'],
  ['7', '8', '9', '÷', 'C'],
  ['4', '5', '6', '×', '%'],
  ['1', '2', '3', '−', '±'],
  ['0', '.', '+', '='],
];

const CalculatorKeypad: React.FC<Props> = ({onPress}) => {
  const theme = useTheme();

  // Accessibility labels for better screen reader support
  const getAccessibilityLabel = (label: string): string => {
    const labels: Record<string, string> = {
      'MC': 'Memory Clear',
      'MR': 'Memory Recall',
      'M+': 'Memory Add',
      'M-': 'Memory Subtract',
      'AC': 'Clear All',
      'C': 'Clear Entry',
      '=': 'Equals',
      '±': 'Toggle Sign',
      '%': 'Percentage',
      '÷': 'Divide',
      '×': 'Multiply',
      '−': 'Subtract',
      '+': 'Add',
      '.': 'Decimal Point',
    };
    return labels[label] || `Number ${label}`;
  };

  const getAccessibilityHint = (label: string): string => {
    const hints: Record<string, string> = {
      'MC': 'Clears the value stored in memory',
      'MR': 'Recalls the value stored in memory',
      'M+': 'Adds current value to memory',
      'M-': 'Subtracts current value from memory',
      'AC': 'Clears all input and resets calculator',
      'C': 'Clears the last digit entered',
      '=': 'Calculates and displays the result',
      '±': 'Changes the sign of the current number',
      '%': 'Converts current number to percentage',
      '÷': 'Divides by the next number',
      '×': 'Multiplies by the next number',
      '−': 'Subtracts the next number',
      '+': 'Adds the next number',
      '.': 'Inserts a decimal point',
    };
    return hints[label] || `Enters ${label}`;
  };

  return (
    <View style={styles.wrapper}>
      {layout.map((row, rowIndex) => (
        <View key={`row-${rowIndex.toString()}`} style={[styles.row, rowIndex !== layout.length - 1 && styles.rowSpacing]}>
          {row.map((label, index) => {
            if (!label) {
              return <View key={`spacer-${rowIndex}-${index}`} style={styles.spacer} />;
            }
            const isAction = ['AC', 'C', '=', '±', '%', '÷', '×', '−', '+'].includes(label);
            const buttonMode = label === '=' ? 'contained' : isAction ? 'contained-tonal' : 'outlined';
            const buttonStyle = [
              styles.button,
              index !== row.length - 1 && styles.buttonSpacing,
              label === '=' && {backgroundColor: theme.colors.primary},
              label === 'C' && {backgroundColor: theme.colors.errorContainer},
            ];
            const textColor =
              label === '='
                ? theme.colors.onPrimary
                : label === 'C'
                ? theme.colors.onErrorContainer
                : undefined;
            return (
              <Button
                key={label}
                mode={buttonMode}
                onPress={() => onPress(label)}
                style={buttonStyle}
                textColor={textColor}
                labelStyle={styles.label}
                accessibilityLabel={getAccessibilityLabel(label)}
                accessibilityHint={getAccessibilityHint(label)}
                accessibilityRole="button"
                accessible={true}
              >
                {label}
              </Button>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  wrapper: {
    marginTop: 16,
  },
  rowSpacing: {
    marginBottom: 12,
  },
  button: {
    flex: 1,
    borderRadius: 12,
  },
  buttonSpacing: {
    marginRight: 12,
  },
  label: {
    fontSize: 18,
  },
  spacer: {
    flex: 1,
  },
});

export default CalculatorKeypad;
