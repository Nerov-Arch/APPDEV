import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

type Props = {
  hasAsthma: boolean;
  setHasAsthma: (v: boolean) => void;
  hasHeart: boolean;
  setHasHeart: (v: boolean) => void;
};

export default function ConditionsToggle({ hasAsthma, setHasAsthma, hasHeart, setHasHeart }: Props) {
  return (
    <View style={styles.block}>
      <Text style={styles.subTitle}>Medical Conditions (select all that apply)</Text>
      <View style={styles.conditionRow}>
        <Text>Asthma</Text>
        <Switch value={hasAsthma} onValueChange={setHasAsthma} />
      </View>
      <View style={styles.conditionRow}>
        <Text>Heart Problems</Text>
        <Switch value={hasHeart} onValueChange={setHasHeart} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginVertical: 10 },
  subTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  conditionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
});
