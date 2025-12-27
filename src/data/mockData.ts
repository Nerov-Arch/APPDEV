import { Condition } from '../types';

export type MockUser = {
  id: number;
  name: string;
  age: number;
  weight: number;
  calorieGoal: number;
  conditions: Condition[];
};

export type MockWorkout = {
  id: number;
  userId: number;
  exerciseName: string;
  duration: number;
  caloriesBurned: number;
  date: string;
};

// Dummy user data
export const MOCK_USERS: MockUser[] = [
  {
    id: 1,
    name: 'John Doe',
    age: 30,
    weight: 70,
    calorieGoal: 300,
    conditions: [],
  },
  {
    id: 2,
    name: 'Jane Smith',
    age: 28,
    weight: 65,
    calorieGoal: 250,
    conditions: ['asthma'],
  },
  {
    id: 3,
    name: 'Bob Johnson',
    age: 45,
    weight: 85,
    calorieGoal: 400,
    conditions: ['heart'],
  },
];

// Dummy workout history
export const MOCK_WORKOUTS: MockWorkout[] = [
  { id: 1, userId: 1, exerciseName: 'Running', duration: 20, caloriesBurned: 220, date: '2025-12-25' },
  { id: 2, userId: 1, exerciseName: 'Push-ups', duration: 15, caloriesBurned: 105, date: '2025-12-25' },
  { id: 3, userId: 2, exerciseName: 'Squats', duration: 25, caloriesBurned: 150, date: '2025-12-24' },
  { id: 4, userId: 3, exerciseName: 'Brisk Walk', duration: 30, caloriesBurned: 120, date: '2025-12-23' },
];

export const DEFAULT_USER_ID = 1; // Default user for the app
