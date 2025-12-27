import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Exercise } from '../types';

type Props = { exercises: Exercise[] };

export default function ExerciseList({ exercises }: Props) {
  return (
    <View style={styles.block}>
      <Text style={styles.subTitle}>Allowed Exercises</Text>
      <FlatList
        data={exercises}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.exerciseRow}>
            <Text style={styles.exerciseName}>{item.name} ({item.intensity})</Text>
            <Text style={styles.exerciseCal}>{item.caloriesPerMin} cal/min</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ color: '#666' }}>No exercises available for selected conditions.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginVertical: 10 },
  subTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  exerciseRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  exerciseName: { fontSize: 15 },
  exerciseCal: { color: '#444' },
});
