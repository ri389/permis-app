import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Apparition, BoutonAnime } from '@/components/anime';
import { SignIcon } from '@/components/sign-icon';
import { Text } from '@/components/texte';
import { C, R } from '@/constants/ui';
import { CATEGORIES } from '@/data/categories';
import { PANNEAUX } from '@/data/panneaux';
import { useProgres } from '@/lib/progress';
import { estMaitrisee } from '@/lib/srs';

export default function Catalogue() {
  const { cartes } = useProgres();

  return (
    <ScrollView contentContainerStyle={styles.page}>
      {CATEGORIES.map((cat, i) => {
        const liste = PANNEAUX.filter((p) => p.categorie === cat.id);
        if (!liste.length) return null;
        return (
          <Apparition key={cat.id} index={i} style={{ gap: 10 }}>
            <View style={styles.entete}>
              <View style={[styles.pastille, { backgroundColor: cat.couleur }]} />
              <Text style={styles.titre}>{cat.nom}</Text>
            </View>
            <View style={styles.grille}>
              {liste.map((p) => {
                const etat = cartes[p.id];
                return (
                  <BoutonAnime
                    key={p.id}
                    style={styles.tuile}
                    onPress={() => router.push({ pathname: '/panneau/[id]', params: { id: p.id } })}>
                    <SignIcon panneau={p} size={64} />
                    <Text style={styles.nom} numberOfLines={2}>
                      {p.nom}
                    </Text>
                    {estMaitrisee(etat) ? (
                      <Badge texte="✓ maîtrisé" couleur={C.succes} fond={C.succesClair} />
                    ) : etat ? (
                      <Badge texte="en cours" couleur={C.texte2} fond={C.jaugeFond} />
                    ) : (
                      <Badge texte="nouveau" couleur={C.primaire} fond={C.primaireClair} />
                    )}
                  </BoutonAnime>
                );
              })}
            </View>
          </Apparition>
        );
      })}
    </ScrollView>
  );
}

function Badge({ texte, couleur, fond }: { texte: string; couleur: string; fond: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: fond }]}>
      <Text style={[styles.badgeTexte, { color: couleur }]}>{texte}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 40, gap: 22 },
  entete: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pastille: { width: 10, height: 10, borderRadius: 5 },
  titre: { fontSize: 18, fontWeight: '700', color: C.texte },
  grille: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tuile: {
    width: '31%',
    flexGrow: 1,
    maxWidth: '32.5%',
    alignItems: 'center',
    gap: 6,
    backgroundColor: C.carte,
    borderRadius: R.m,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: C.bordure,
  },
  nom: { fontSize: 12, fontWeight: '600', color: C.texte, textAlign: 'center', minHeight: 32 },
  badge: { borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8 },
  badgeTexte: { fontSize: 12, fontWeight: '700' },
});
