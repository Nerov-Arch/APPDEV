import React, { useState, useMemo, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import { EXERCISES } from './data/exercises';
import { Condition, Exercise } from './types';
import { computeRecommendations } from './hooks/useRecommendations';
import { userService } from './services/userService';
import ConditionsToggle from './components/ConditionsToggle';
import ExerciseList from './components/ExerciseList';
import RecommendationList from './components/RecommendationList';
import WorkoutHistory from './components/WorkoutHistory';

export default function App() {
  const currentUser = userService.getCurrentUser();

  const [age, setAge] = useState<string>(String(currentUser.age));
  const [weight, setWeight] = useState<string>(String(currentUser.weight));
  const [targetCalories, setTargetCalories] = useState<string>(String(currentUser.calorieGoal));
  const [hasAsthma, setHasAsthma] = useState<boolean>(currentUser.conditions.includes('asthma'));
  const [hasHeart, setHasHeart] = useState<boolean>(currentUser.conditions.includes('heart'));

  const selectedConditions = useMemo<Condition[]>(() => {
    const c: Condition[] = [];
    if (hasAsthma) c.push('asthma');
    if (hasHeart) c.push('heart');
    return c;
  }, [hasAsthma, hasHeart]);

  const allowedExercises = useMemo(() => {
    return EXERCISES.filter(ex => {
      if (selectedConditions.includes('asthma') && (ex.intensity === 'high' || (ex.restrictedFor || []).includes('asthma'))) {
        return false;
      }
      if (selectedConditions.includes('heart')) {
        if (ex.intensity === 'high' || (ex.restrictedFor || []).includes('heart')) return false;
      }
      return true;
    });
  }, [selectedConditions]);

  const target = Number(targetCalories) || 0;
  const { recs, total } = computeRecommendations(allowedExercises as Exercise[], target, 10);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Fitness Recommender</Text>
        <Text style={styles.subtitle}>User: {currentUser.name}</Text>

        <View style={styles.row}>
          <View style={styles.inputBlock}>
            <Text style={styles.label}>Age</Text>
            <TextInput style={styles.input} keyboardType="number-pad" value={age} onChangeText={setAge} />
          </View>
          <View style={styles.inputBlock}>
            <Text style={styles.label}>Weight (kg)</Text>
            <TextInput style={styles.input} keyboardType="number-pad" value={weight} onChangeText={setWeight} />
          </View>
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Target Calories to Burn</Text>
          <TextInput style={styles.input} keyboardType="number-pad" value={targetCalories} onChangeText={setTargetCalories} />
        </View>

        <ConditionsToggle hasAsthma={hasAsthma} setHasAsthma={setHasAsthma} hasHeart={hasHeart} setHasHeart={setHasHeart} />

        <ExerciseList exercises={allowedExercises} />

        <RecommendationList recs={recs} total={total} target={target} />

        <WorkoutHistory userId={currentUser.id} />

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  inputBlock: { flex: 1, marginRight: 8 },
  block: { marginVertical: 10 },
  label: { fontSize: 14, color: '#333', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6 },
});
