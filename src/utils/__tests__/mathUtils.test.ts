import {
  sanitizeExpression,
  evaluateExpression,
  formatResult,
  isOperator,
  toPercentage,
  clamp,
} from '../mathUtils';

describe('mathUtils', () => {
  describe('sanitizeExpression', () => {
    it('should replace × with *', () => {
      expect(sanitizeExpression('5×3')).toBe('5*3');
    });

    it('should replace ÷ with /', () => {
      expect(sanitizeExpression('10÷2')).toBe('10/2');
    });

    it('should replace − with -', () => {
      expect(sanitizeExpression('10−5')).toBe('10-5');
    });

    it('should handle multiple replacements', () => {
      expect(sanitizeExpression('10×2÷5−3')).toBe('10*2/5-3');
    });

    it('should handle empty string', () => {
      expect(sanitizeExpression('')).toBe('');
    });
  });

  describe('evaluateExpression', () => {
    it('should evaluate simple addition', () => {
      expect(evaluateExpression('5+3')).toBe(8);
    });

    it('should evaluate simple subtraction', () => {
      expect(evaluateExpression('10-3')).toBe(7);
    });

    it('should evaluate simple multiplication', () => {
      expect(evaluateExpression('5×3')).toBe(15);
    });

    it('should evaluate simple division', () => {
      expect(evaluateExpression('10÷2')).toBe(5);
    });

    it('should evaluate complex expressions', () => {
      expect(evaluateExpression('(10+5)×2')).toBe(30);
    });

    it('should handle decimal numbers', () => {
      expect(evaluateExpression('5.5+2.5')).toBe(8);
    });

    it('should handle negative numbers', () => {
      expect(evaluateExpression('-5+3')).toBe(-2);
    });

    it('should return 0 for empty expression', () => {
      expect(evaluateExpression('')).toBe(0);
    });

    it('should return 0 for whitespace-only expression', () => {
      expect(evaluateExpression('   ')).toBe(0);
    });

    it('should throw error for invalid expression', () => {
      expect(() => evaluateExpression('5++3')).toThrow('Invalid expression');
    });

    it('should throw error for division by zero (Infinity)', () => {
      expect(() => evaluateExpression('5/0')).toThrow('Invalid expression');
    });
  });

  describe('formatResult', () => {
    it('should format integer without decimals', () => {
      expect(formatResult(5)).toBe('5');
    });

    it('should format decimal numbers', () => {
      expect(formatResult(5.5)).toBe('5.5');
    });

    it('should round to 6 decimal places', () => {
      expect(formatResult(1 / 3)).toBe('0.333333');
    });

    it('should handle very small numbers', () => {
      const result = formatResult(0.0000001);
      expect(result).toBe('0.0000001');
    });

    it('should return "Error" for Infinity', () => {
      expect(formatResult(Infinity)).toBe('Error');
    });

    it('should return "Error" for -Infinity', () => {
      expect(formatResult(-Infinity)).toBe('Error');
    });

    it('should return "Error" for NaN', () => {
      expect(formatResult(NaN)).toBe('Error');
    });

    it('should handle negative numbers', () => {
      expect(formatResult(-5)).toBe('-5');
    });

    it('should handle zero', () => {
      expect(formatResult(0)).toBe('0');
    });
  });

  describe('isOperator', () => {
    it('should return true for +', () => {
      expect(isOperator('+')).toBe(true);
    });

    it('should return true for -', () => {
      expect(isOperator('-')).toBe(true);
    });

    it('should return true for ×', () => {
      expect(isOperator('×')).toBe(true);
    });

    it('should return true for ÷', () => {
      expect(isOperator('÷')).toBe(true);
    });

    it('should return false for numbers', () => {
      expect(isOperator('5')).toBe(false);
    });

    it('should return false for letters', () => {
      expect(isOperator('a')).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(isOperator('')).toBe(false);
    });
  });

  describe('toPercentage', () => {
    it('should convert 100 to 1', () => {
      expect(toPercentage(100)).toBe(1);
    });

    it('should convert 50 to 0.5', () => {
      expect(toPercentage(50)).toBe(0.5);
    });

    it('should convert 0 to 0', () => {
      expect(toPercentage(0)).toBe(0);
    });

    it('should handle negative numbers', () => {
      expect(toPercentage(-100)).toBe(-1);
    });

    it('should handle decimal percentages', () => {
      expect(toPercentage(25.5)).toBe(0.255);
    });
  });

  describe('clamp', () => {
    it('should return value if within range', () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it('should return min if value is below range', () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it('should return max if value is above range', () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it('should handle negative ranges', () => {
      expect(clamp(-5, -10, 0)).toBe(-5);
    });

    it('should handle value equal to min', () => {
      expect(clamp(0, 0, 10)).toBe(0);
    });

    it('should handle value equal to max', () => {
      expect(clamp(10, 0, 10)).toBe(10);
    });

    it('should handle decimal numbers', () => {
      expect(clamp(5.5, 0.0, 10.0)).toBe(5.5);
    });
  });
});
