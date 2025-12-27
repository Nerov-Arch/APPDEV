import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Rec = { exercise: { id: string; name: string }; duration: number; calories: number };

type Props = { recs: Rec[]; total: number; target: number };

export default function RecommendationList({ recs, total, target }: Props) {
  return (
    <View style={styles.block}>
      <Text style={styles.subTitle}>Recommendations</Text>
      {recs.map(r => (
        <View key={r.exercise.id} style={styles.recoRow}>
          <Text style={styles.exerciseName}>{r.exercise.name}</Text>
          <Text style={styles.recoText}>{r.duration} min — {Math.round(r.calories)} cal</Text>
        </View>
      ))}

      <View style={{ marginTop: 8 }}>
        <Text style={styles.summary}>Total estimated: {Math.round(total)} cal</Text>
        {total < target ? (
          <Text style={styles.warning}>Under target by {Math.round(target - total)} cal. Increase duration or add more exercises.</Text>
        ) : (
          <Text style={styles.ok}>Goal reached ✅</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginVertical: 10 },
  subTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  recoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  exerciseName: { fontSize: 15 },
  recoText: { color: '#333' },
  summary: { fontWeight: '600', marginTop: 6 },
  warning: { color: '#b33', marginTop: 4 },
  ok: { color: 'green', marginTop: 4 },
});
