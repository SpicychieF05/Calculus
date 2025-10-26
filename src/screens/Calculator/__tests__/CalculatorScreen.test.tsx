import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import {NavigationContainer} from '@react-navigation/native';
import {PaperProvider} from 'react-native-paper';
import CalculatorScreen from '../CalculatorScreen';
import {useAppStore} from '@store/useAppStore';

// Mock navigation
const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <PaperProvider>
      <NavigationContainer>{component}</NavigationContainer>
    </PaperProvider>
  );
};

describe('CalculatorScreen Integration Tests', () => {
  beforeEach(() => {
    // Reset store before each test
    const store = useAppStore.getState();
    store.clearAll();
    store.clearHistory();
    mockNavigate.mockClear();
  });

  it('should render calculator screen with display and keypad', () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    // Check if keypad buttons are rendered
    expect(getByText('0')).toBeTruthy();
    expect(getByText('1')).toBeTruthy();
    expect(getByText('=')).toBeTruthy();
    expect(getByText('+')).toBeTruthy();
  });

  it('should perform simple addition', async () => {
    const {getByText, getByTestId} = renderWithProviders(<CalculatorScreen />);
    
    // Press 5
    fireEvent.press(getByText('5'));
    
    // Press +
    fireEvent.press(getByText('+'));
    
    // Press 3
    fireEvent.press(getByText('3'));
    
    // Press =
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('8');
    });
  });

  it('should perform simple subtraction', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('10'));
    fireEvent.press(getByText('−'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('7');
    });
  });

  it('should perform multiplication', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('×'));
    fireEvent.press(getByText('4'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('20');
    });
  });

  it('should perform division', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('20'));
    fireEvent.press(getByText('÷'));
    fireEvent.press(getByText('4'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('5');
    });
  });

  it('should handle complex expression', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    // (10 + 5) × 2 = 30
    fireEvent.press(getByText('10'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('×'));
    fireEvent.press(getByText('2'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('30');
    });
  });

  it('should clear entry with C button', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('3'));
    
    let store = useAppStore.getState();
    expect(store.expression).toBe('53');
    
    fireEvent.press(getByText('C'));
    
    await waitFor(() => {
      store = useAppStore.getState();
      expect(store.expression).toBe('5');
    });
  });

  it('should clear all with AC button', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('3'));
    
    fireEvent.press(getByText('AC'));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.expression).toBe('');
      expect(store.result).toBe('0');
    });
  });

  it('should toggle sign with ± button', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('±'));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.expression).toBe('-5');
    });
  });

  it('should apply percentage with % button', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('50'));
    fireEvent.press(getByText('%'));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.expression).toBe('0.5');
    });
  });

  it('should handle memory operations', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    // Store 5 in memory
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('M+'));
    
    let store = useAppStore.getState();
    expect(store.memory).toBe(5);
    
    // Clear display
    fireEvent.press(getByText('AC'));
    
    // Recall memory
    fireEvent.press(getByText('MR'));
    
    await waitFor(() => {
      store = useAppStore.getState();
      expect(store.result).toBe('5');
    });
    
    // Clear memory
    fireEvent.press(getByText('MC'));
    
    await waitFor(() => {
      store = useAppStore.getState();
      expect(store.memory).toBeNull();
    });
  });

  it('should add calculation to history after evaluation', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.history).toHaveLength(1);
      expect(store.history[0].expression).toBe('5+3');
      expect(store.history[0].result).toBe('8');
    });
  });

  it('should navigate to history screen when history icon is pressed', () => {
    const {getByLabelText} = renderWithProviders(<CalculatorScreen />);
    
    // Try to find history button (may need adjustment based on actual accessibility label)
    const historyButton = getByLabelText('history');
    fireEvent.press(historyButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('History');
  });

  it('should navigate to settings screen when settings icon is pressed', () => {
    const {getByLabelText} = renderWithProviders(<CalculatorScreen />);
    
    const settingsButton = getByLabelText('cog-outline');
    fireEvent.press(settingsButton);
    
    expect(mockNavigate).toHaveBeenCalledWith('Settings');
  });

  it('should handle division by zero gracefully', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('÷'));
    fireEvent.press(getByText('0'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('Error');
    });
  });

  it('should allow chaining operations after evaluation', async () => {
    const {getByText} = renderWithProviders(<CalculatorScreen />);
    
    // First calculation: 5 + 3 = 8
    fireEvent.press(getByText('5'));
    fireEvent.press(getByText('+'));
    fireEvent.press(getByText('3'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('8');
    });
    
    // Continue with result: 8 × 2 = 16
    fireEvent.press(getByText('×'));
    fireEvent.press(getByText('2'));
    fireEvent.press(getByText('='));
    
    await waitFor(() => {
      const store = useAppStore.getState();
      expect(store.result).toBe('16');
    });
  });
});
