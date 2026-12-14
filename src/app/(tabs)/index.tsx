import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ThemeIcon } from '@/components/item-icon';
import { SignIcon } from '@/components/sign-icon';
import { motDuJour, PRENOM, salutation, surnomDuJour } from '@/constants/perso';
import { C, R } from '@/constants/ui';
import { CATEGORIES } from '@/data/categories';
import { ITEMS, type Famille } from '@/data/items';
import { PANNEAUX } from '@/data/panneaux';
import { THEMES } from '@/data/themes';
import { NOUVELLES_PAR_SESSION, useProgres } from '@/lib/progress';
import { estMaitrisee, type EtatCarte } from '@/lib/srs';

export default function Accueil() {
  const { nbDues, nbNouvelles, serie, cartes, pret, maintenant } = useProgres();
  const maitrises = ITEMS.filter((p) => estMaitrisee(cartes[p.id])).length;
  const aReviser = nbDues + Math.min(nbNouvelles, NOUVELLES_PAR_SESSION);
  const toutFait = pret && aReviser === 0;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.bonjour}>{salutation(maintenant)} 💛</Text>
      <Text style={styles.sousTitre}>{motDuJour(maintenant)}</Text>

      <View style={styles.hero}>
        <Text style={styles.heroLabel}>Aujourd’hui</Text>
        <Text style={styles.heroChiffre}>{toutFait ? '✓' : aReviser}</Text>
        <Text style={styles.heroTexte}>
          {toutFait
            ? `Tout est révisé pour aujourd’hui, ${surnomDuJour(maintenant)}. Reviens demain !`
            : `panneau${aReviser > 1 ? 'x' : ''} à réviser${nbDues ? ` dont ${nbDues} à revoir` : ''}`}
        </Text>
        <Pressable
          style={({ pressed }) => [styles.bouton, pressed && { opacity: 0.85 }]}
          onPress={() => router.push(toutFait ? { pathname: '/revision', params: { mode: 'libre' } } : '/revision')}>
          <Text style={styles.boutonTexte}>{toutFait ? 'Réviser quand même' : 'Commencer'}</Text>
        </Pressable>
      </View>

      <View style={styles.stats}>
        <Stat valeur={`${serie}`} label={serie > 1 ? 'jours d’affilée' : 'jour d’affilée'} emoji="🔥" />
        <Stat valeur={`${maitrises}/${ITEMS.length}`} label="maîtrisés" emoji="🎯" />
      </View>

      <Text style={styles.section}>Les panneaux</Text>
      {CATEGORIES.map((cat) => {
        const exemple = PANNEAUX.find((p) => p.categorie === cat.id);
        if (!exemple) return null;
        return (
          <LigneFamille
            key={cat.id}
            famille={cat.id}
            nom={cat.nom}
            description={cat.description}
            couleur={cat.couleur}
            icone={<SignIcon panneau={exemple} size={44} />}
            cartes={cartes}
          />
        );
      })}

      <Text style={styles.section}>Les règles du code</Text>
      {THEMES.map((theme) => (
        <LigneFamille
          key={theme.id}
          famille={theme.id}
          nom={theme.nom}
          description={theme.description}
          couleur={theme.couleur}
          icone={<ThemeIcon theme={theme.id} />}
          cartes={cartes}
        />
      ))}

      <Text style={styles.dedicace}>Conçue spécialement pour toi, {PRENOM} ❤️</Text>
    </ScrollView>
  );
}

function LigneFamille({
  famille,
  nom,
  description,
  couleur,
  icone,
  cartes,
}: {
  famille: Famille;
  nom: string;
  description: string;
  couleur: string;
  icone: ReactNode;
  cartes: Record<string, EtatCarte>;
}) {
  const liste = ITEMS.filter((i) => i.famille === famille);
  if (!liste.length) return null;
  const maitrises = liste.filter((i) => estMaitrisee(cartes[i.id])).length;
  return (
    <Pressable
      style={({ pressed }) => [styles.ligne, pressed && { backgroundColor: C.primaireClair }]}
      onPress={() => router.push({ pathname: '/revision', params: { famille } })}>
      {icone}
      <View style={{ flex: 1 }}>
        <Text style={styles.ligneTitre}>{nom}</Text>
        <Text style={styles.ligneTexte}>{description}</Text>
        <View style={styles.jaugeFond}>
          <View style={[styles.jauge, { width: `${(maitrises / liste.length) * 100}%`, backgroundColor: couleur }]} />
        </View>
      </View>
      <Text style={styles.ligneCompte}>
        {maitrises}/{liste.length}
      </Text>
    </Pressable>
  );
}

function Stat({ valeur, label, emoji }: { valeur: string; label: string; emoji: string }) {
  return (
    <View style={styles.stat}>
      <Text style={{ fontSize: 22 }}>{emoji}</Text>
      <Text style={styles.statValeur}>{valeur}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, paddingBottom: 40, gap: 12 },
  bonjour: { fontSize: 30, fontWeight: '800', color: C.texte },
  sousTitre: { fontSize: 15, color: C.texte2, marginBottom: 8 },
  hero: { backgroundColor: C.primaire, borderRadius: R.l, padding: 22, gap: 4 },
  heroLabel: { color: C.surPrimaire2, fontSize: 14, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
  heroChiffre: { color: '#fff', fontSize: 56, fontWeight: '800', lineHeight: 64 },
  heroTexte: { color: '#fff', fontSize: 16, marginBottom: 14 },
  bouton: { backgroundColor: C.accent, borderRadius: R.m, paddingVertical: 14, alignItems: 'center' },
  boutonTexte: { color: C.texte, fontSize: 17, fontWeight: '800' },
  stats: { flexDirection: 'row', gap: 12 },
  stat: { flex: 1, backgroundColor: C.carte, borderRadius: R.m, padding: 16, borderWidth: 1, borderColor: C.bordure },
  statValeur: { fontSize: 24, fontWeight: '800', color: C.texte, marginTop: 4 },
  statLabel: { fontSize: 13, color: C.texte2 },
  section: { fontSize: 18, fontWeight: '700', color: C.texte, marginTop: 12 },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: C.carte,
    borderRadius: R.m,
    padding: 12,
    borderWidth: 1,
    borderColor: C.bordure,
  },
  ligneTitre: { fontSize: 16, fontWeight: '700', color: C.texte },
  ligneTexte: { fontSize: 13, color: C.texte2 },
  jaugeFond: { height: 6, borderRadius: 3, backgroundColor: C.jaugeFond, overflow: 'hidden', marginTop: 6 },
  jauge: { height: 6, borderRadius: 3 },
  dedicace: { fontSize: 13, color: C.texte2, textAlign: 'center', marginTop: 16, fontStyle: 'italic' },
  ligneCompte: { fontSize: 14, fontWeight: '700', color: C.texte2 },
});
