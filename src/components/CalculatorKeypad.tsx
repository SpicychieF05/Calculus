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
