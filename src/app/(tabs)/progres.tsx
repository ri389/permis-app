import { router } from 'expo-router';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ItemIcon } from '@/components/item-icon';
import { C, R } from '@/constants/ui';
import { CATEGORIES } from '@/data/categories';
import { ITEMS, lienFiche, titreItem } from '@/data/items';
import { THEMES } from '@/data/themes';
import { tauxEchec, useProgres } from '@/lib/progress';
import { cleJour, estMaitrisee } from '@/lib/srs';

const JOURS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

export default function Progres() {
  const { cartes, historique, serie, reinitialiser, maintenant } = useProgres();

  const vus = ITEMS.filter((p) => cartes[p.id]).length;
  const maitrises = ITEMS.filter((p) => estMaitrisee(cartes[p.id])).length;
  const pctMaitrise = Math.round((maitrises / ITEMS.length) * 100);

  const semaine = Array.from({ length: 7 }, (_, i) => {
    const ts = maintenant - (6 - i) * 24 * 60 * 60 * 1000;
    const h = historique[cleJour(ts)];
    return { jour: JOURS[new Date(ts).getDay()], revisions: h?.revisions ?? 0, bonnes: h?.bonnes ?? 0 };
  });
  const maxJour = Math.max(1, ...semaine.map((j) => j.revisions));

  const faibles = ITEMS.filter((p) => cartes[p.id]?.echecs)
    .sort((a, b) => tauxEchec(cartes[b.id]) - tauxEchec(cartes[a.id]))
    .slice(0, 5);

  function confirmerReinit() {
    const msg = 'Effacer toute la progression ? Cette action est définitive.';
    if (Platform.OS === 'web') {
      if (globalThis.confirm?.(msg)) reinitialiser();
      return;
    }
    Alert.alert('Réinitialiser', msg, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Effacer', style: 'destructive', onPress: reinitialiser },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.carte}>
        <Text style={styles.label}>Maîtrise du code</Text>
        <Text style={styles.gros}>{pctMaitrise}%</Text>
        <View style={styles.jaugeFond}>
          <View style={[styles.jauge, { width: `${(vus / ITEMS.length) * 100}%`, backgroundColor: C.primaireClair }]} />
          <View style={[styles.jauge, { width: `${pctMaitrise}%`, backgroundColor: C.succes, position: 'absolute' }]} />
        </View>
        <Text style={styles.petit}>
          {maitrises} maîtrisés · {vus - maitrises} en cours · {ITEMS.length - vus} jamais vus
        </Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.label}>7 derniers jours · série de {serie} 🔥</Text>
        <View style={styles.graph}>
          {semaine.map((j, i) => (
            <View key={i} style={styles.colonne}>
              <Text style={styles.valeurBarre}>{j.revisions || ''}</Text>
              <View style={[styles.barreJour, { height: Math.max(4, (j.revisions / maxJour) * 90) }]}>
                <View
                  style={{
                    height: j.revisions ? `${(j.bonnes / j.revisions) * 100}%` : 0,
                    backgroundColor: C.succes,
                    borderRadius: 6,
                  }}
                />
              </View>
              <Text style={[styles.jour, i === 6 && { color: C.texte, fontWeight: '800' }]}>{j.jour}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.petit}>En vert : bonnes réponses du jour.</Text>
      </View>

      <View style={styles.carte}>
        <Text style={styles.label}>Par famille</Text>
        {[...CATEGORIES, ...THEMES].map((cat) => {
          const liste = ITEMS.filter((p) => p.famille === cat.id);
          if (!liste.length) return null;
          const m = liste.filter((p) => estMaitrisee(cartes[p.id])).length;
          return (
            <View key={cat.id} style={{ gap: 4 }}>
              <View style={styles.ligneCat}>
                <Text style={styles.nomCat}>{cat.nom}</Text>
                <Text style={styles.petit}>
                  {m}/{liste.length}
                </Text>
              </View>
              <View style={styles.jaugeFond}>
                <View style={[styles.jauge, { width: `${(m / liste.length) * 100}%`, backgroundColor: cat.couleur }]} />
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.carte}>
        <Text style={styles.label}>Points faibles</Text>
        {faibles.length === 0 ? (
          <Text style={styles.petit}>Aucune erreur pour l’instant. Continue comme ça !</Text>
        ) : (
          <>
            {faibles.map((p) => {
              const e = cartes[p.id];
              return (
                <Pressable
                  key={p.id}
                  style={styles.ligneFaible}
                  onPress={() => router.push(lienFiche(p))}>
                  <ItemIcon item={p} size={38} />
                  <Text style={styles.nomFaible} numberOfLines={2}>
                    {titreItem(p)}
                  </Text>
                  <Text style={[styles.petit, { color: C.erreur }]}>
                    {e.echecs} erreur{e.echecs > 1 ? 's' : ''}
                  </Text>
                </Pressable>
              );
            })}
            <Pressable
              style={({ pressed }) => [styles.bouton, pressed && { opacity: 0.85 }]}
              onPress={() => router.push({ pathname: '/revision', params: { mode: 'faibles' } })}>
              <Text style={styles.boutonTexte}>Travailler mes points faibles</Text>
            </Pressable>
          </>
        )}
      </View>

      <Pressable onPress={confirmerReinit} style={{ alignSelf: 'center', padding: 10 }}>
        <Text style={[styles.petit, { textDecorationLine: 'underline' }]}>Réinitialiser la progression</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, gap: 14, paddingBottom: 40 },
  carte: { backgroundColor: C.carte, borderRadius: R.l, padding: 18, gap: 10, borderWidth: 1, borderColor: C.bordure },
  label: { fontSize: 14, fontWeight: '700', color: C.texte2, textTransform: 'uppercase', letterSpacing: 0.6 },
  gros: { fontSize: 44, fontWeight: '800', color: C.texte },
  petit: { fontSize: 13, color: C.texte2 },
  jaugeFond: { height: 10, borderRadius: 5, backgroundColor: C.jaugeFond, overflow: 'hidden' },
  jauge: { height: 10, borderRadius: 5 },
  graph: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 130 },
  colonne: { alignItems: 'center', flex: 1, gap: 4 },
  valeurBarre: { fontSize: 11, color: C.texte2, height: 14 },
  barreJour: {
    width: 22,
    borderRadius: 6,
    backgroundColor: C.primaireClair,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  jour: { fontSize: 12, color: C.texte2 },
  ligneCat: { flexDirection: 'row', justifyContent: 'space-between' },
  nomCat: { fontSize: 15, fontWeight: '600', color: C.texte },
  ligneFaible: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  nomFaible: { flex: 1, fontSize: 15, color: C.texte },
  bouton: { backgroundColor: C.primaire, borderRadius: R.m, paddingVertical: 13, alignItems: 'center', marginTop: 4 },
  boutonTexte: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
