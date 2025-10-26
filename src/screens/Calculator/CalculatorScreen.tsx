import React, {useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import {Appbar} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import type {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';

import CalculatorDisplay from '@components/CalculatorDisplay';
import CalculatorKeypad from '@components/CalculatorKeypad';
import {useAppStore} from '@store/useAppStore';
import type {MainTabParamList} from '@navigation/AppNavigator';

const CalculatorScreen: React.FC = () => {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const {
    expression,
    result,
    appendInput,
    applyOperator,
    clearEntry,
    clearAll,
    evaluate,
    toggleSign,
    applyPercentage,
    handleMemoryOp,
  } = useAppStore();

  const handlePress = useCallback(
    (value: string) => {
      if (['MC', 'MR', 'M+', 'M-'].includes(value)) {
        handleMemoryOp(value as 'MC' | 'MR' | 'M+' | 'M-');
        return;
      }
      if (value === 'AC') {
        clearAll();
        return;
      }
      if (value === 'C') {
        clearEntry();
        return;
      }
      if (value === '=') {
        evaluate();
        return;
      }
      if (value === '±') {
        toggleSign();
        return;
      }
      if (value === '%') {
        applyPercentage();
        return;
      }
      if (['+', '−', '×', '÷'].includes(value)) {
        applyOperator(value);
        return;
      }

      appendInput(value);
    },
    [appendInput, applyOperator, applyPercentage, clearAll, clearEntry, evaluate, handleMemoryOp, toggleSign],
  );

  return (
    <View style={styles.container}>
      <Appbar.Header elevated mode="small">
        <Appbar.Content title="Calculator" />
  <Appbar.Action icon="history" onPress={() => navigation.navigate('History')} />
  <Appbar.Action icon="cog-outline" onPress={() => navigation.navigate('Settings')} />
      </Appbar.Header>

      <View style={styles.content}>
        <CalculatorDisplay expression={expression} result={result} />
        <CalculatorKeypad onPress={handlePress} />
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
    paddingHorizontal: 24,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
});

export default CalculatorScreen;
