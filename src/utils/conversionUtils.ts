export type TemperatureUnit = 'C' | 'F' | 'K';
export type LengthUnit = 'mm' | 'cm' | 'm' | 'km';

const lengthFactor: Record<LengthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
};

export const convertTemperature = (
  value: number,
  from: TemperatureUnit,
  to: TemperatureUnit,
): number => {
  if (!Number.isFinite(value)) {
    return NaN;
  }
  let kelvin = value;
  switch (from) {
    case 'C':
      kelvin = value + 273.15;
      break;
    case 'F':
      kelvin = ((value - 32) * 5) / 9 + 273.15;
      break;
    case 'K':
    default:
      kelvin = value;
  }

  switch (to) {
    case 'C':
      return kelvin - 273.15;
    case 'F':
      return ((kelvin - 273.15) * 9) / 5 + 32;
    case 'K':
    default:
      return kelvin;
  }
};

export const convertLength = (value: number, from: LengthUnit, to: LengthUnit): number => {
  if (!Number.isFinite(value)) {
    return NaN;
  }
  const inMeters = value * lengthFactor[from];
  return inMeters / lengthFactor[to];
};

export type AgeResult = {
  years: number;
  months: number;
  days: number;
};

export const calculateAge = (birthDate: Date, referenceDate: Date): AgeResult => {
  let years = referenceDate.getFullYear() - birthDate.getFullYear();
  let months = referenceDate.getMonth() - birthDate.getMonth();
  let days = referenceDate.getDate() - birthDate.getDate();

  if (days < 0) {
    const prevMonth = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {years, months, days};
};
