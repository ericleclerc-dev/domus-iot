export type ComfortStatus = {
  label: string;
  color: string;
  bg: string;
};

export const getComfortStatus = (temp: number, hum: number): ComfortStatus => {
  if (temp > 20 && temp < 25 && hum > 40 && hum < 60) {
    return {
      label: 'Optimal',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    };
  }
  if (hum > 65) {
    return { label: 'Humide', color: 'text-secondary', bg: 'bg-secondary/10' };
  }
  if (temp < 19) {
    return { label: 'Frais', color: 'text-cyan-500', bg: 'bg-cyan-500/10' };
  }
  return { label: 'À surveiller', color: 'text-primary', bg: 'bg-primary/10' };
};
