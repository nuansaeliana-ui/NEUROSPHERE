
export const KURS_EUR_TO_IDR = 16850;

export const calculateTotalTM = (enpe: number, luv: number, stable: number): number => {
  return enpe + luv + stable;
};

export const convertTMtoIDR = (tmValue: number): number => {
  return tmValue * KURS_EUR_TO_IDR;
};

export const generateSovereignHash = (data: string): string => {
  const seed = `${data}-${Date.now()}-${Math.random()}`;
  const hash = btoa(seed).substring(0, 16).toLowerCase();
  return `0x${hash}`;
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value);
};

export const formatTM = (value: number): string => {
  return value.toLocaleString('id-ID', { minimumFractionDigits: 2 }) + ' TM';
};
