import {
  convertTemperature,
  convertLength,
  calculateAge,
  type TemperatureUnit,
  type LengthUnit,
} from '../conversionUtils';

describe('conversionUtils', () => {
  describe('convertTemperature', () => {
    describe('Celsius conversions', () => {
      it('should convert Celsius to Fahrenheit', () => {
        expect(convertTemperature(0, 'C', 'F')).toBeCloseTo(32, 2);
        expect(convertTemperature(100, 'C', 'F')).toBeCloseTo(212, 2);
        expect(convertTemperature(37, 'C', 'F')).toBeCloseTo(98.6, 2);
      });

      it('should convert Celsius to Kelvin', () => {
        expect(convertTemperature(0, 'C', 'K')).toBeCloseTo(273.15, 2);
        expect(convertTemperature(100, 'C', 'K')).toBeCloseTo(373.15, 2);
        expect(convertTemperature(-273.15, 'C', 'K')).toBeCloseTo(0, 2);
      });

      it('should return same value for Celsius to Celsius', () => {
        expect(convertTemperature(25, 'C', 'C')).toBe(25);
      });
    });

    describe('Fahrenheit conversions', () => {
      it('should convert Fahrenheit to Celsius', () => {
        expect(convertTemperature(32, 'F', 'C')).toBeCloseTo(0, 2);
        expect(convertTemperature(212, 'F', 'C')).toBeCloseTo(100, 2);
        expect(convertTemperature(98.6, 'F', 'C')).toBeCloseTo(37, 2);
      });

      it('should convert Fahrenheit to Kelvin', () => {
        expect(convertTemperature(32, 'F', 'K')).toBeCloseTo(273.15, 2);
        expect(convertTemperature(212, 'F', 'K')).toBeCloseTo(373.15, 2);
      });

      it('should return same value for Fahrenheit to Fahrenheit', () => {
        expect(convertTemperature(72, 'F', 'F')).toBe(72);
      });
    });

    describe('Kelvin conversions', () => {
      it('should convert Kelvin to Celsius', () => {
        expect(convertTemperature(273.15, 'K', 'C')).toBeCloseTo(0, 2);
        expect(convertTemperature(373.15, 'K', 'C')).toBeCloseTo(100, 2);
      });

      it('should convert Kelvin to Fahrenheit', () => {
        expect(convertTemperature(273.15, 'K', 'F')).toBeCloseTo(32, 2);
        expect(convertTemperature(373.15, 'K', 'F')).toBeCloseTo(212, 2);
      });

      it('should return same value for Kelvin to Kelvin', () => {
        expect(convertTemperature(300, 'K', 'K')).toBe(300);
      });
    });

    describe('edge cases', () => {
      it('should handle negative temperatures', () => {
        expect(convertTemperature(-40, 'C', 'F')).toBeCloseTo(-40, 2);
      });

      it('should return NaN for non-finite input', () => {
        expect(convertTemperature(Infinity, 'C', 'F')).toBeNaN();
        expect(convertTemperature(NaN, 'C', 'F')).toBeNaN();
      });
    });
  });

  describe('convertLength', () => {
    describe('millimeter conversions', () => {
      it('should convert mm to cm', () => {
        expect(convertLength(10, 'mm', 'cm')).toBeCloseTo(1, 2);
      });

      it('should convert mm to m', () => {
        expect(convertLength(1000, 'mm', 'm')).toBeCloseTo(1, 2);
      });

      it('should convert mm to km', () => {
        expect(convertLength(1000000, 'mm', 'km')).toBeCloseTo(1, 2);
      });

      it('should return same value for mm to mm', () => {
        expect(convertLength(100, 'mm', 'mm')).toBe(100);
      });
    });

    describe('centimeter conversions', () => {
      it('should convert cm to mm', () => {
        expect(convertLength(1, 'cm', 'mm')).toBeCloseTo(10, 2);
      });

      it('should convert cm to m', () => {
        expect(convertLength(100, 'cm', 'm')).toBeCloseTo(1, 2);
      });

      it('should convert cm to km', () => {
        expect(convertLength(100000, 'cm', 'km')).toBeCloseTo(1, 2);
      });
    });

    describe('meter conversions', () => {
      it('should convert m to mm', () => {
        expect(convertLength(1, 'm', 'mm')).toBeCloseTo(1000, 2);
      });

      it('should convert m to cm', () => {
        expect(convertLength(1, 'm', 'cm')).toBeCloseTo(100, 2);
      });

      it('should convert m to km', () => {
        expect(convertLength(1000, 'm', 'km')).toBeCloseTo(1, 2);
      });

      it('should return same value for m to m', () => {
        expect(convertLength(5, 'm', 'm')).toBe(5);
      });
    });

    describe('kilometer conversions', () => {
      it('should convert km to mm', () => {
        expect(convertLength(1, 'km', 'mm')).toBeCloseTo(1000000, 2);
      });

      it('should convert km to cm', () => {
        expect(convertLength(1, 'km', 'cm')).toBeCloseTo(100000, 2);
      });

      it('should convert km to m', () => {
        expect(convertLength(1, 'km', 'm')).toBeCloseTo(1000, 2);
      });
    });

    describe('edge cases', () => {
      it('should handle zero length', () => {
        expect(convertLength(0, 'm', 'km')).toBe(0);
      });

      it('should handle decimal lengths', () => {
        expect(convertLength(2.5, 'm', 'cm')).toBeCloseTo(250, 2);
      });

      it('should return NaN for non-finite input', () => {
        expect(convertLength(Infinity, 'm', 'km')).toBeNaN();
        expect(convertLength(NaN, 'm', 'km')).toBeNaN();
      });
    });
  });

  describe('calculateAge', () => {
    it('should calculate age correctly for a simple case', () => {
      const birthDate = new Date('2000-01-01');
      const referenceDate = new Date('2023-01-01');
      const result = calculateAge(birthDate, referenceDate);
      expect(result).toEqual({years: 23, months: 0, days: 0});
    });

    it('should calculate age with months and days', () => {
      const birthDate = new Date('2000-01-15');
      const referenceDate = new Date('2023-05-20');
      const result = calculateAge(birthDate, referenceDate);
      expect(result).toEqual({years: 23, months: 4, days: 5});
    });

    it('should handle leap year births', () => {
      const birthDate = new Date('2000-02-29');
      const referenceDate = new Date('2023-03-01');
      const result = calculateAge(birthDate, referenceDate);
      expect(result.years).toBe(23);
      expect(result.months).toBe(0);
      expect(result.days).toBeGreaterThanOrEqual(0);
    });

    it('should handle same birth and reference date', () => {
      const date = new Date('2023-05-15');
      const result = calculateAge(date, date);
      expect(result).toEqual({years: 0, months: 0, days: 0});
    });

    it('should handle age less than a year', () => {
      const birthDate = new Date('2023-01-15');
      const referenceDate = new Date('2023-05-20');
      const result = calculateAge(birthDate, referenceDate);
      expect(result).toEqual({years: 0, months: 4, days: 5});
    });

    it('should handle age less than a month', () => {
      const birthDate = new Date('2023-05-01');
      const referenceDate = new Date('2023-05-15');
      const result = calculateAge(birthDate, referenceDate);
      expect(result).toEqual({years: 0, months: 0, days: 14});
    });

    it('should handle when reference day is before birth day in month', () => {
      const birthDate = new Date('2000-01-31');
      const referenceDate = new Date('2023-02-15');
      const result = calculateAge(birthDate, referenceDate);
      expect(result.years).toBe(23);
      expect(result.months).toBe(0);
      expect(result.days).toBeGreaterThanOrEqual(0);
    });

    it('should handle different month lengths correctly', () => {
      const birthDate = new Date('2000-01-31');
      const referenceDate = new Date('2000-03-01');
      const result = calculateAge(birthDate, referenceDate);
      expect(result.years).toBe(0);
      expect(result.months).toBe(1);
      // Days will depend on February length (29 in 2000)
      expect(result.days).toBeGreaterThanOrEqual(0);
    });

    it('should calculate correct age for older dates', () => {
      const birthDate = new Date('1950-06-15');
      const referenceDate = new Date('2023-10-20');
      const result = calculateAge(birthDate, referenceDate);
      expect(result.years).toBe(73);
      expect(result.months).toBe(4);
      expect(result.days).toBe(5);
    });
  });
});
