import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import {evaluateExpression, formatResult, toPercentage} from '@utils/mathUtils';
import type {ThemeMode} from '@theme/index';

type HistoryEntry = {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
};

type CurrencyCache = Record<string, {timestamp: number; rates: Record<string, number>}>;

type AppState = {
  // preferences
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;

  // calculator state
  expression: string;
  result: string;
  memory: number | null;
  justEvaluated: boolean;
  appendInput: (value: string) => void;
  applyOperator: (operator: string) => void;
  clearEntry: () => void;
  clearAll: () => void;
  evaluate: () => void;
  toggleSign: () => void;
  applyPercentage: () => void;
  handleMemoryOp: (op: 'MC' | 'MR' | 'M+' | 'M-') => void;

  // history
  history: HistoryEntry[];
  addHistoryEntry: (expression: string, result: string) => void;
  removeHistoryEntry: (id: string) => void;
  clearHistory: () => void;
  reuseHistoryEntry: (entry: HistoryEntry) => void;

  // currency cache
  currencyCache: CurrencyCache;
  upsertCurrencyRates: (base: string, rates: Record<string, number>) => void;
};

const MAX_HISTORY = 50;

export const useAppStore = create<AppState>()(
  persist(
    set => ({
      themeMode: 'system',
      setThemeMode: mode => set({themeMode: mode}),

      expression: '',
      result: '0',
      memory: null,
      justEvaluated: false,
      appendInput: value => {
        set(state => {
          const nextExpression = state.justEvaluated ? '' : state.expression;
          return {
            expression: `${nextExpression}${value}`,
            justEvaluated: false,
          };
        });
      },
      applyOperator: operator => {
        set(state => {
          const source = state.justEvaluated ? state.result : state.expression;
          const cleaned = source.replace(/[+\-−×÷%]+$/, '');
          const nextExpression = cleaned.length === 0 ? `${state.result}${operator}` : `${cleaned}${operator}`;
          return {
            expression: nextExpression,
            justEvaluated: false,
          };
        });
      },
      clearEntry: () => {
        set(state => ({
          expression: state.expression.slice(0, -1),
        }));
      },
      clearAll: () => set({expression: '', result: '0', justEvaluated: false}),
      evaluate: () => {
        set(state => {
          const displayExpression = state.expression.length > 0 ? state.expression : state.result;
          if (!displayExpression) {
            return state;
          }
          try {
            const numeric = evaluateExpression(displayExpression);
            if (!Number.isFinite(numeric)) {
              return {...state, result: 'Error', justEvaluated: true};
            }
            const formatted = formatResult(numeric);
            return {
              ...state,
              result: formatted,
              history: [
                {
                  id: `${Date.now()}`,
                  expression: displayExpression,
                  result: formatted,
                  timestamp: Date.now(),
                },
                ...state.history,
              ].slice(0, MAX_HISTORY),
              justEvaluated: true,
              expression: '',
            };
          } catch (error) {
            return {...state, result: 'Error', justEvaluated: true};
          }
        });
      },
      toggleSign: () => {
        set(state => {
          if (state.justEvaluated) {
            const current = -1 * Number(state.result);
            if (!Number.isFinite(current)) {
              return state;
            }
            return {result: formatResult(current)};
          }
          const regex = /(-?\d*\.?\d+)$/;
          const match = regex.exec(state.expression);
          if (!match) {
            return state;
          }
          const [value] = match;
          const toggled = value.startsWith('-') ? value.slice(1) : `-${value}`;
          const nextExpression = `${state.expression.slice(0, match.index)}${toggled}`;
          return {expression: nextExpression};
        });
      },
      applyPercentage: () => {
        set(state => {
          if (state.justEvaluated) {
            const asNumber = Number(state.result);
            if (!Number.isFinite(asNumber)) {
              return state;
            }
            return {result: formatResult(toPercentage(asNumber))};
          }
          const regex = /(-?\d*\.?\d+)$/;
          const match = regex.exec(state.expression);
          if (!match) {
            return state;
          }
          const numeric = Number(match[0]);
          if (!Number.isFinite(numeric)) {
            return state;
          }
          const converted = formatResult(toPercentage(numeric));
          const nextExpression = `${state.expression.slice(0, match.index)}${converted}`;
          return {expression: nextExpression};
        });
      },
      handleMemoryOp: op => {
        set(state => {
          switch (op) {
            case 'MC':
              return {memory: null};
            case 'MR':
              if (state.memory == null) {
                return state;
              }
              return {
                expression: state.justEvaluated ? '' : `${state.expression}${formatResult(state.memory)}`,
                result: state.justEvaluated ? formatResult(state.memory) : state.result,
                justEvaluated: false,
              };
            case 'M+': {
              const current = evaluateExpression(state.expression || state.result);
              const updated = (state.memory ?? 0) + current;
              return {memory: updated};
            }
            case 'M-': {
              const current = evaluateExpression(state.expression || state.result);
              const updated = (state.memory ?? 0) - current;
              return {memory: updated};
            }
            default:
              return state;
          }
        });
      },

      history: [],
      addHistoryEntry: (expression, result) => {
        set(state => ({
          history: [
            {id: `${Date.now()}`, expression, result, timestamp: Date.now()},
            ...state.history,
          ].slice(0, MAX_HISTORY),
        }));
      },
      removeHistoryEntry: id => {
        set(state => ({history: state.history.filter(item => item.id !== id)}));
      },
      clearHistory: () => set({history: []}),
      reuseHistoryEntry: entry => {
        set({expression: entry.expression, result: entry.result, justEvaluated: false});
      },

      currencyCache: {},
      upsertCurrencyRates: (base, rates) => {
        set(state => ({
          currencyCache: {
            ...state.currencyCache,
            [base]: {timestamp: Date.now(), rates},
          },
        }));
      },
    }),
    {
      name: 'smart-calc-plus-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        themeMode: state.themeMode,
        history: state.history,
        currencyCache: state.currencyCache,
      }),
    },
  ),
);

export type {HistoryEntry};
