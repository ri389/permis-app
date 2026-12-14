import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Apparition, BoutonAnime } from '@/components/anime';
import { ThemeIcon } from '@/components/item-icon';
import { Text } from '@/components/texte';
import { C, R } from '@/constants/ui';
import { QUESTIONS } from '@/data/questions';
import { THEMES } from '@/data/themes';
import { useProgres } from '@/lib/progress';
import { estMaitrisee } from '@/lib/srs';

/** Le cours : toutes les règles par thème, avec la bonne réponse. */
export default function Regles() {
  const { cartes } = useProgres();

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {THEMES.map((theme, i) => {
        const liste = QUESTIONS.filter((q) => q.theme === theme.id);
        if (!liste.length) return null;
        return (
          <Apparition key={theme.id} index={i} style={{ gap: 8 }}>
            <View style={styles.entete}>
              <ThemeIcon theme={theme.id} size={32} />
              <Text style={styles.titre}>{theme.nom}</Text>
            </View>
            {liste.map((q) => (
              <BoutonAnime
                key={q.id}
                style={[styles.ligne, { borderLeftColor: theme.couleur }]}
                onPress={() => router.push({ pathname: '/question/[id]', params: { id: q.id } })}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.enonce}>{q.enonce}</Text>
                  <Text style={styles.reponse}>→ {q.reponse}</Text>
                </View>
                {estMaitrisee(cartes[q.id]) && <Text style={styles.maitrise}>✓</Text>}
              </BoutonAnime>
            ))}
          </Apparition>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 40, gap: 22 },
  entete: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  titre: { fontSize: 18, fontWeight: '700', color: C.texte },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: C.carte,
    borderRadius: R.m,
    padding: 14,
    borderWidth: 1,
    borderLeftWidth: 5,
    borderColor: C.bordure,
  },
  enonce: { fontSize: 15, fontWeight: '600', color: C.texte, lineHeight: 21 },
  reponse: { fontSize: 14, fontWeight: '700', color: C.succes },
  maitrise: { fontSize: 18, fontWeight: '800', color: C.succes },
});
