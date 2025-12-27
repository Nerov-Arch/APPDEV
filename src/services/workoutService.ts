import { MOCK_WORKOUTS, MockWorkout } from '../data/mockData';

// Mock workout service — replace with MySQL calls later
class WorkoutService {
  private workouts: MockWorkout[] = [...MOCK_WORKOUTS];
  private nextId: number = Math.max(...this.workouts.map(w => w.id)) + 1;

  saveWorkout(userId: number, exerciseName: string, duration: number, caloriesBurned: number): MockWorkout {
    const workout: MockWorkout = {
      id: this.nextId++,
      userId,
      exerciseName,
      duration,
      caloriesBurned,
      date: new Date().toISOString().split('T')[0],
    };
    this.workouts.push(workout);
    return workout;
  }

  getWorkoutsByUser(userId: number): MockWorkout[] {
    return this.workouts.filter(w => w.userId === userId);
  }

  getWorkoutsByDate(userId: number, date: string): MockWorkout[] {
    return this.workouts.filter(w => w.userId === userId && w.date === date);
  }

  getTotalCaloriesToday(userId: number): number {
    const today = new Date().toISOString().split('T')[0];
    return this.getWorkoutsByDate(userId, today).reduce((sum, w) => sum + w.caloriesBurned, 0);
  }
}

export const workoutService = new WorkoutService();
