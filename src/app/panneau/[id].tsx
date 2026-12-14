import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { SignIcon } from '@/components/sign-icon';
import { Text } from '@/components/texte';
import { C, R } from '@/constants/ui';
import { nomCategorie } from '@/data/categories';
import { trouverPanneau } from '@/data/panneaux';
import { useProgres } from '@/lib/progress';

export default function DetailPanneau() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const panneau = trouverPanneau(id);
  const { cartes } = useProgres();

  if (!panneau) return <Text style={{ padding: 20 }}>Panneau introuvable.</Text>;
  const etat = cartes[panneau.id];

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: nomCategorie(panneau.categorie) }} />
      <View style={styles.illustration}>
        <SignIcon panneau={panneau} size={180} />
      </View>
      <Text style={styles.nom}>{panneau.nom}</Text>
      <Text style={styles.texte}>{panneau.signification}</Text>

      {panneau.aRetenir && (
        <View style={styles.astuce}>
          <Text style={styles.astuceTitre}>💡 À retenir</Text>
          <Text style={styles.texte}>{panneau.aRetenir}</Text>
        </View>
      )}

      {etat && (
        <Text style={styles.stats}>
          {etat.reussites} bonne{etat.reussites > 1 ? 's' : ''} réponse{etat.reussites > 1 ? 's' : ''} ·{' '}
          {etat.echecs} erreur{etat.echecs > 1 ? 's' : ''} · boîte {etat.boite}/5
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 14, paddingBottom: 40 },
  illustration: { alignItems: 'center', paddingVertical: 20, backgroundColor: C.carte, borderRadius: R.l },
  nom: { fontSize: 24, fontWeight: '800', color: C.texte },
  texte: { fontSize: 16, lineHeight: 24, color: C.texte },
  astuce: { backgroundColor: C.astuceFond, borderRadius: R.m, padding: 16, gap: 6 },
  astuceTitre: { fontSize: 15, fontWeight: '800', color: C.astuceTexte },
  stats: { fontSize: 13, color: C.texte2 },
});
