import {renderHook, act} from '@testing-library/react-native';
import {useAppStore} from '../useAppStore';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage');

describe('useAppStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    const {result} = renderHook(() => useAppStore());
    act(() => {
      result.current.clearAll();
      result.current.clearHistory();
      result.current.setThemeMode('system');
    });
  });

  describe('theme management', () => {
    it('should set theme mode', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.setThemeMode('dark');
      });

      expect(result.current.themeMode).toBe('dark');
    });
  });

  describe('calculator operations', () => {
    it('should append input to expression', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.appendInput('3');
      });

      expect(result.current.expression).toBe('53');
    });

    it('should apply operator', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
      });

      expect(result.current.expression).toBe('5+');
    });

    it('should clear entry (remove last character)', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.appendInput('3');
        result.current.clearEntry();
      });

      expect(result.current.expression).toBe('5');
    });

    it('should clear all', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
        result.current.appendInput('3');
        result.current.clearAll();
      });

      expect(result.current.expression).toBe('');
      expect(result.current.result).toBe('0');
    });

    it('should evaluate simple expression', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
        result.current.appendInput('3');
        result.current.evaluate();
      });

      expect(result.current.result).toBe('8');
      expect(result.current.justEvaluated).toBe(true);
    });

    it('should evaluate complex expression', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('10');
        result.current.applyOperator('×');
        result.current.appendInput('2');
        result.current.applyOperator('+');
        result.current.appendInput('5');
        result.current.evaluate();
      });

      expect(result.current.result).toBe('25');
    });

    it('should handle division by zero', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('÷');
        result.current.appendInput('0');
        result.current.evaluate();
      });

      expect(result.current.result).toBe('Error');
    });

    it('should toggle sign of number in expression', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.toggleSign();
      });

      expect(result.current.expression).toBe('-5');
    });

    it('should toggle sign of result after evaluation', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.evaluate();
        result.current.toggleSign();
      });

      expect(result.current.result).toBe('-5');
    });

    it('should apply percentage to number in expression', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('50');
        result.current.applyPercentage();
      });

      expect(result.current.expression).toBe('0.5');
    });

    it('should apply percentage to result after evaluation', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('100');
        result.current.evaluate();
        result.current.applyPercentage();
      });

      expect(result.current.result).toBe('1');
    });

    it('should start new expression after evaluation when appending', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.evaluate();
        result.current.appendInput('3');
      });

      expect(result.current.expression).toBe('3');
      expect(result.current.justEvaluated).toBe(false);
    });

    it('should use result when applying operator after evaluation', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
        result.current.appendInput('3');
        result.current.evaluate();
        result.current.applyOperator('×');
      });

      expect(result.current.expression).toBe('8×');
    });
  });

  describe('memory operations', () => {
    it('should clear memory', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.handleMemoryOp('M+');
        result.current.handleMemoryOp('MC');
      });

      expect(result.current.memory).toBeNull();
    });

    it('should recall memory value', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.handleMemoryOp('M+');
        result.current.clearAll();
        result.current.handleMemoryOp('MR');
      });

      expect(result.current.result).toBe('5');
    });

    it('should add to memory', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.handleMemoryOp('M+');
        result.current.clearAll();
        result.current.appendInput('3');
        result.current.handleMemoryOp('M+');
      });

      expect(result.current.memory).toBe(8);
    });

    it('should subtract from memory', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('10');
        result.current.handleMemoryOp('M+');
        result.current.clearAll();
        result.current.appendInput('3');
        result.current.handleMemoryOp('M-');
      });

      expect(result.current.memory).toBe(7);
    });

    it('should handle MR when memory is null', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.handleMemoryOp('MR');
      });

      expect(result.current.result).toBe('0');
    });
  });

  describe('history management', () => {
    it('should add history entry on evaluation', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
        result.current.appendInput('3');
        result.current.evaluate();
      });

      expect(result.current.history).toHaveLength(1);
      expect(result.current.history[0].expression).toBe('5+3');
      expect(result.current.history[0].result).toBe('8');
    });

    it('should remove history entry', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
        result.current.appendInput('3');
        result.current.evaluate();
      });

      const historyId = result.current.history[0].id;

      act(() => {
        result.current.removeHistoryEntry(historyId);
      });

      expect(result.current.history).toHaveLength(0);
    });

    it('should clear all history', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.evaluate();
        result.current.appendInput('3');
        result.current.evaluate();
        result.current.clearHistory();
      });

      expect(result.current.history).toHaveLength(0);
    });

    it('should reuse history entry', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.appendInput('5');
        result.current.applyOperator('+');
        result.current.appendInput('3');
        result.current.evaluate();
      });

      const historyEntry = result.current.history[0];

      act(() => {
        result.current.clearAll();
        result.current.reuseHistoryEntry(historyEntry);
      });

      expect(result.current.expression).toBe('5+3');
      expect(result.current.result).toBe('8');
    });

    it('should limit history to 50 entries', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        for (let i = 0; i < 60; i++) {
          result.current.appendInput('1');
          result.current.evaluate();
        }
      });

      expect(result.current.history).toHaveLength(50);
    });
  });

  describe('currency cache', () => {
    it('should upsert currency rates', () => {
      const {result} = renderHook(() => useAppStore());
      
      const rates = {USD: 1, EUR: 0.85, GBP: 0.73};

      act(() => {
        result.current.upsertCurrencyRates('USD', rates);
      });

      expect(result.current.currencyCache.USD).toBeDefined();
      expect(result.current.currencyCache.USD.rates).toEqual(rates);
    });

    it('should update existing currency cache', () => {
      const {result} = renderHook(() => useAppStore());
      
      act(() => {
        result.current.upsertCurrencyRates('USD', {EUR: 0.85});
        result.current.upsertCurrencyRates('USD', {EUR: 0.90, GBP: 0.75});
      });

      expect(result.current.currencyCache.USD.rates).toEqual({EUR: 0.90, GBP: 0.75});
    });
  });
});
