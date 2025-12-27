export type Condition = 'asthma' | 'heart';

export type Exercise = {
  id: string;
  name: string;
  intensity: 'light' | 'moderate' | 'high';
  caloriesPerMin: number;
  restrictedFor?: Condition[];
};
