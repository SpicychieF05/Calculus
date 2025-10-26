import React, {useMemo, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Appbar, Button, HelperText, Menu, Text, TextInput} from 'react-native-paper';

import {convertLength, LengthUnit} from '@utils/conversionUtils';

const units: LengthUnit[] = ['mm', 'cm', 'm', 'km'];

const LengthConverterScreen: React.FC = () => {
  const [value, setValue] = useState('100');
  const [fromUnit, setFromUnit] = useState<LengthUnit>('cm');
  const [toUnit, setToUnit] = useState<LengthUnit>('m');
  const [fromVisible, setFromVisible] = useState(false);
  const [toVisible, setToVisible] = useState(false);

  const convertedValue = useMemo(() => {
    const numeric = Number(value);
    if (Number.isNaN(numeric)) {
      return null;
    }
    return convertLength(numeric, fromUnit, toUnit);
  }, [value, fromUnit, toUnit]);

  return (
    <View style={styles.container}>
      <Appbar.Header mode="small" elevated>
        <Appbar.Content title="Length" />
      </Appbar.Header>
      <View style={styles.content}>
        <TextInput
          label="Value"
          keyboardType="decimal-pad"
          value={value}
          onChangeText={setValue}
          mode="outlined"
          style={styles.input}
        />

        <View style={styles.row}>
          <Menu
            visible={fromVisible}
            onDismiss={() => setFromVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setFromVisible(true)}
                style={[styles.dropdown, styles.spacingRight]}
              >
                {fromUnit}
              </Button>
            }
          >
            {units.map(unit => (
              <Menu.Item
                key={unit}
                onPress={() => {
                  setFromUnit(unit);
                  setFromVisible(false);
                }}
                title={unit}
              />
            ))}
          </Menu>
          <Menu
            visible={toVisible}
            onDismiss={() => setToVisible(false)}
            anchor={
              <Button mode="outlined" onPress={() => setToVisible(true)} style={styles.dropdown}>
                {toUnit}
              </Button>
            }
          >
            {units.map(unit => (
              <Menu.Item
                key={unit}
                onPress={() => {
                  setToUnit(unit);
                  setToVisible(false);
                }}
                title={unit}
              />
            ))}
          </Menu>
        </View>

        {convertedValue !== null ? (
          <View style={styles.resultCard}>
            <Text variant="headlineSmall" style={styles.resultMain}>
              {convertedValue.toFixed(4)}
            </Text>
            <Text variant="bodyMedium" style={styles.resultSubtitle}>
              {value || '0'} {fromUnit} = {convertedValue.toFixed(4)} {toUnit}
            </Text>
          </View>
        ) : (
          <HelperText type="error" style={styles.helper}>
            Enter a valid number to convert.
          </HelperText>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  input: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  resultCard: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(98, 91, 113, 0.12)',
    marginTop: 16,
  },
  dropdown: {
    flex: 1,
  },
  spacingRight: {
    marginRight: 12,
  },
  resultMain: {
    marginBottom: 4,
  },
  resultSubtitle: {
    marginBottom: 4,
  },
  helper: {
    marginTop: 12,
  },
});

export default LengthConverterScreen;
