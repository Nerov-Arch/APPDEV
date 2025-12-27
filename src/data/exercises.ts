import { Exercise } from '../types';

export const EXERCISES: Exercise[] = [
  { id: 'run', name: 'Running', intensity: 'high', caloriesPerMin: 11, restrictedFor: ['asthma', 'heart'] },
  { id: 'jumping', name: 'Jumping Jacks', intensity: 'high', caloriesPerMin: 9, restrictedFor: ['asthma'] },
  { id: 'squat', name: 'Squats', intensity: 'moderate', caloriesPerMin: 6, restrictedFor: [] },
  { id: 'pushups', name: 'Push-ups', intensity: 'moderate', caloriesPerMin: 7, restrictedFor: [] },
  { id: 'walk', name: 'Brisk Walk', intensity: 'light', caloriesPerMin: 4, restrictedFor: [] },
  { id: 'yoga', name: 'Yoga (gentle)', intensity: 'light', caloriesPerMin: 3, restrictedFor: [] },
];
