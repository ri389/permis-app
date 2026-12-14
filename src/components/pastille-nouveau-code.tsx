import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/texte';
import { C } from '@/constants/ui';

/** Signale une règle issue du nouveau Code de la route béninois (loi n° 2026-18). */
export function PastilleNouveauCode() {
  return (
    <View style={styles.pastille}>
      <Text style={styles.texte}>Nouveau code 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pastille: {
    alignSelf: 'center',
    backgroundColor: C.primaireClair,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  texte: { fontSize: 13, fontWeight: '700', color: C.primaire },
});
