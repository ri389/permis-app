import Lightbulb from 'lucide-react-native/icons/lightbulb';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/texte';
import { C, R } from '@/constants/ui';

/** Encadré « À retenir » avec une ampoule. `compact` : sans titre ni fond (dans l'explication d'une réponse). */
export function ARetenir({ texte, compact }: { texte: string; compact?: boolean }) {
  if (compact) {
    return (
      <View style={styles.ligne}>
        <Lightbulb size={18} color={C.astuceTexte} strokeWidth={2.2} style={{ marginTop: 2 }} />
        <Text style={[styles.texte, { color: C.astuceTexte, flex: 1 }]}>{texte}</Text>
      </View>
    );
  }
  return (
    <View style={styles.encadre}>
      <View style={styles.ligne}>
        <Lightbulb size={18} color={C.astuceTexte} strokeWidth={2.2} />
        <Text style={styles.titre}>À retenir</Text>
      </View>
      <Text style={styles.texte}>{texte}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  encadre: { backgroundColor: C.astuceFond, borderRadius: R.m, padding: 16, gap: 6 },
  ligne: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  titre: { fontSize: 15, fontWeight: '800', color: C.astuceTexte },
  texte: { fontSize: 15, lineHeight: 22, color: C.texte },
});
