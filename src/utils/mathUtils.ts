const OPERATORS = ['+', '-', '×', '÷'];

export const sanitizeExpression = (expression: string): string =>
  expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');

export const evaluateExpression = (expression: string): number => {
  const sanitized = sanitizeExpression(expression);
  if (!sanitized.trim()) {
    return 0;
  }

  // eslint-disable-next-line no-new-func
  const fn = new Function(`return (${sanitized})`);
  const value = fn();
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error('Invalid expression');
  }
  return value;
};

export const formatResult = (value: number): string => {
  if (!Number.isFinite(value)) {
    return 'Error';
  }
  const rounded = Math.round((value + Number.EPSILON) * 1_000_000) / 1_000_000;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toString();
};

export const isOperator = (value: string): boolean => OPERATORS.includes(value);

export const toPercentage = (value: number): number => value / 100;

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
