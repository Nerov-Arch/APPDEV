import { Exercise } from '../types';

export function computeRecommendations(allowedExercises: Exercise[], targetCalories: number, defaultDuration = 10) {
  const recs: { exercise: Exercise; duration: number; calories: number }[] = [];
  let total = 0;

  for (const ex of allowedExercises) {
    const calories = ex.caloriesPerMin * defaultDuration;
    recs.push({ exercise: ex, duration: defaultDuration, calories });
    total += calories;
    if (total >= targetCalories) break;
  }

  if (total < targetCalories && allowedExercises.length > 0 && recs.length > 0) {
    const remaining = targetCalories - total;
    const primary = recs[0];
    const extraMinutes = Math.ceil(remaining / primary.exercise.caloriesPerMin);
    primary.duration += extraMinutes;
    primary.calories += extraMinutes * primary.exercise.caloriesPerMin;
    total += extraMinutes * primary.exercise.caloriesPerMin;
  }

  return { recs, total, target: targetCalories };
}
