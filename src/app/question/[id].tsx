import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { PastilleNouveauCode } from '@/components/pastille-nouveau-code';
import { Scene } from '@/components/scene';
import { SignIcon } from '@/components/sign-icon';
import { Text } from '@/components/texte';
import { C, R } from '@/constants/ui';
import { nomFamille } from '@/data/items';
import { trouverPanneau } from '@/data/panneaux';
import { trouverQuestion } from '@/data/questions';
import { useProgres } from '@/lib/progress';

export default function DetailQuestion() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const question = trouverQuestion(id);
  const { cartes } = useProgres();

  if (!question) return <Text style={{ padding: 20 }}>Question introuvable.</Text>;
  const etat = cartes[question.id];
  const signe = question.panneau ? trouverPanneau(question.panneau) : undefined;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: nomFamille(question.theme) }} />
      {question.nouveauCode && <PastilleNouveauCode />}
      {(question.scene || signe) && (
        <View style={styles.illustration}>
          {question.scene ? <Scene scene={question.scene} largeur={260} /> : signe && <SignIcon panneau={signe} size={150} />}
        </View>
      )}
      <Text style={styles.enonce}>{question.enonce}</Text>

      <View style={styles.reponse}>
        <Text style={styles.reponseLabel}>✓ Bonne réponse</Text>
        <Text style={styles.reponseTexte}>{question.reponse}</Text>
      </View>

      <Text style={styles.texte}>{question.explication}</Text>

      {question.aRetenir && (
        <View style={styles.astuce}>
          <Text style={styles.astuceTitre}>💡 À retenir</Text>
          <Text style={styles.texte}>{question.aRetenir}</Text>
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
  enonce: { fontSize: 20, fontWeight: '800', color: C.texte, lineHeight: 27 },
  reponse: {
    backgroundColor: C.succesClair,
    borderRadius: R.m,
    borderLeftWidth: 5,
    borderColor: C.succes,
    padding: 16,
    gap: 4,
  },
  reponseLabel: { fontSize: 13, fontWeight: '800', color: C.succes, textTransform: 'uppercase', letterSpacing: 0.5 },
  reponseTexte: { fontSize: 17, fontWeight: '700', color: C.texte },
  texte: { fontSize: 16, lineHeight: 24, color: C.texte },
  astuce: { backgroundColor: C.astuceFond, borderRadius: R.m, padding: 16, gap: 6 },
  astuceTitre: { fontSize: 15, fontWeight: '800', color: C.astuceTexte },
  stats: { fontSize: 13, color: C.texte2 },
});
