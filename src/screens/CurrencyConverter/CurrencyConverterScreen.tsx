import React, {useEffect, useMemo, useState} from 'react';
import {Keyboard, StyleSheet, View} from 'react-native';
import {Appbar, Button, HelperText, Menu, Text, TextInput} from 'react-native-paper';

import {useCurrencyRates} from '@services/currencyApi';
import {useErrorHandler} from '@hooks/useErrorHandler';

const currencyOptions = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD'];

const CurrencyConverterScreen: React.FC = () => {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [fromMenuVisible, setFromMenuVisible] = useState(false);
  const [toMenuVisible, setToMenuVisible] = useState(false);

  const {message, showError} = useErrorHandler();
  const {data, isFetching, error, refetch} = useCurrencyRates(fromCurrency, [toCurrency]);

  useEffect(() => {
    if (error instanceof Error) {
      showError('Unable to fetch rates. Showing cached values if available.');
    }
  }, [error, showError]);

  const rate = data?.rates?.[toCurrency] ?? null;
  const converted = useMemo(() => {
    const value = Number(amount);
    if (!rate || Number.isNaN(value)) {
      return null;
    }
    return value * rate;
  }, [amount, rate]);

  const handleConvert = () => {
    Keyboard.dismiss();
    refetch();
  };

  return (
    <View style={styles.container}>
      <Appbar.Header mode="small" elevated>
        <Appbar.Content title="Currency" />
      </Appbar.Header>
      <View style={styles.content}>
        <TextInput
          label="Amount"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
          mode="outlined"
          style={styles.input}
        />
        <View style={styles.row}>
          <Menu
            visible={fromMenuVisible}
            onDismiss={() => setFromMenuVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setFromMenuVisible(true)}
                style={[styles.dropdown, styles.dropdownSpacing]}
              >
                {fromCurrency}
              </Button>
            }
          >
            {currencyOptions.map(option => (
              <Menu.Item
                key={option}
                onPress={() => {
                  setFromCurrency(option);
                  setFromMenuVisible(false);
                }}
                title={option}
              />
            ))}
          </Menu>
          <Menu
            visible={toMenuVisible}
            onDismiss={() => setToMenuVisible(false)}
            anchor={
              <Button mode="outlined" onPress={() => setToMenuVisible(true)} style={styles.dropdown}>
                {toCurrency}
              </Button>
            }
          >
            {currencyOptions.map(option => (
              <Menu.Item
                key={option}
                onPress={() => {
                  setToCurrency(option);
                  setToMenuVisible(false);
                }}
                title={option}
              />
            ))}
          </Menu>
        </View>

        <Button mode="contained" onPress={handleConvert} loading={isFetching} style={styles.convertButton}>
          Convert
        </Button>

        {rate && converted !== null ? (
          <View style={styles.resultCard}>
            <Text variant="headlineSmall" style={styles.resultMain}>
              {converted.toFixed(2)}
            </Text>
            <Text variant="bodyMedium" style={styles.resultSubtitle}>
              {amount || '0'} {fromCurrency} = {converted.toFixed(2)} {toCurrency}
            </Text>
            <Text variant="labelSmall" style={styles.rateLabel}>
              Rate: 1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
            </Text>
          </View>
        ) : (
          <HelperText type="info" style={styles.helperText}>
            Converted amount will appear here.
          </HelperText>
        )}

        {message && (
          <HelperText type="error" visible style={styles.helperText}>
            {message}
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
    flex: 1,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  convertButton: {
    marginTop: 8,
    marginBottom: 16,
  },
  resultCard: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: 'rgba(103, 80, 164, 0.1)',
    marginTop: 12,
  },
  rateLabel: {
    opacity: 0.6,
  },
  dropdown: {
    flex: 1,
  },
  dropdownSpacing: {
    marginRight: 12,
  },
  helperText: {
    marginTop: 8,
  },
  resultMain: {
    marginBottom: 4,
  },
  resultSubtitle: {
    marginBottom: 4,
  },
});

export default CurrencyConverterScreen;
