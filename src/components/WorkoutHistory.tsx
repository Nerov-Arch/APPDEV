import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MockWorkout } from '../data/mockData';
import { userService } from '../services/userService';
import { workoutService } from '../services/workoutService';

type Props = { userId?: number };

export default function WorkoutHistory({ userId = 1 }: Props) {
  const [workouts, setWorkouts] = useState<MockWorkout[]>([]);

  useEffect(() => {
    const userWorkouts = workoutService.getWorkoutsByUser(userId);
    setWorkouts(userWorkouts);
  }, [userId]);

  const totalCaloriesToday = useMemo(() => {
    return workoutService.getTotalCaloriesToday(userId);
  }, [workouts, userId]);

  return (
    <View style={styles.block}>
      <Text style={styles.subTitle}>Workout History (Today)</Text>
      {workouts.length === 0 ? (
        <Text style={{ color: '#666', fontSize: 14 }}>No workouts logged today.</Text>
      ) : (
        <>
          {workouts.map(w => (
            <View key={w.id} style={styles.workoutRow}>
              <Text style={styles.exerciseName}>{w.exerciseName}</Text>
              <Text style={styles.workoutDetails}>{w.duration} min — {Math.round(w.caloriesBurned)} cal</Text>
            </View>
          ))}
          <View style={{ marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#eee' }}>
            <Text style={styles.totalLabel}>Total Today: {Math.round(totalCaloriesToday)} cal</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginVertical: 10 },
  subTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  workoutRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  exerciseName: { fontSize: 14, color: '#333' },
  workoutDetails: { fontSize: 14, color: '#666' },
  totalLabel: { fontWeight: '600', color: '#333' },
});
