import { router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import Check from 'lucide-react-native/icons/check';
import Flame from 'lucide-react-native/icons/flame';
import Heart from 'lucide-react-native/icons/heart';
import Target from 'lucide-react-native/icons/target';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Apparition, BoutonAnime, Jauge } from '@/components/anime';
import { ThemeIcon } from '@/components/item-icon';
import { SignIcon } from '@/components/sign-icon';
import { Text } from '@/components/texte';
import { P } from '@/constants/polices';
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
      <Apparition>
        <Text style={styles.bonjour}>
          {salutation(maintenant).replace(PRENOM, '')}
          <Text style={[styles.bonjour, { color: C.rose }]}>{PRENOM}</Text>
        </Text>
        <Text style={styles.sousTitre}>{motDuJour(maintenant)}</Text>
      </Apparition>

      <Apparition index={1} style={styles.hero}>
        <Text style={styles.heroLabel}>Aujourd’hui</Text>
        {pret && (
          <Animated.View entering={ZoomIn.springify().damping(12)} style={{ alignSelf: 'flex-start' }}>
            {toutFait ? (
              <Check size={60} color="#fff" strokeWidth={3} style={{ marginVertical: 5 }} />
            ) : (
              <Text style={styles.heroChiffre}>{aReviser}</Text>
            )}
          </Animated.View>
        )}
        <Text style={styles.heroTexte}>
          {toutFait
            ? `Tout est révisé pour aujourd’hui, ${surnomDuJour(maintenant)}. Reviens demain !`
            : `question${aReviser > 1 ? 's' : ''} à réviser${nbDues ? ` dont ${nbDues} à revoir` : ''}`}
        </Text>
        <BoutonAnime
          style={styles.bouton}
          onPress={() => router.push(toutFait ? { pathname: '/revision', params: { mode: 'libre' } } : '/revision')}>
          <Text style={styles.boutonTexte}>{toutFait ? 'Réviser quand même' : 'Commencer'}</Text>
        </BoutonAnime>
      </Apparition>

      <Apparition index={2} style={styles.stats}>
        <Stat valeur={`${serie}`} label={serie > 1 ? 'jours d’affilée' : 'jour d’affilée'} icone={Flame} />
        <Stat valeur={`${maitrises}/${ITEMS.length}`} label="maîtrisés" icone={Target} />
      </Apparition>

      <Text style={styles.section}>Les panneaux</Text>
      {CATEGORIES.map((cat, i) => {
        const exemple = PANNEAUX.find((p) => p.categorie === cat.id);
        if (!exemple) return null;
        return (
          <LigneFamille
            key={cat.id}
            index={3 + i}
            famille={cat.id}
            nom={cat.nom}
            description={cat.description}
            icone={<SignIcon panneau={exemple} size={44} />}
            cartes={cartes}
          />
        );
      })}

      <Text style={styles.section}>Les règles du code</Text>
      {THEMES.map((theme, i) => (
        <LigneFamille
          key={theme.id}
          index={3 + CATEGORIES.length + i}
          famille={theme.id}
          nom={theme.nom}
          description={theme.description}
          icone={<ThemeIcon theme={theme.id} />}
          cartes={cartes}
        />
      ))}

      <View style={styles.dedicaceLigne}>
        <Text style={styles.dedicace}>
          Conçue spécialement pour toi, <Text style={[styles.dedicace, { color: C.rose }]}>{PRENOM}</Text>
        </Text>
        <Heart size={14} color={C.rose} fill={C.rose} />
      </View>
    </ScrollView>
  );
}

function LigneFamille({
  index,
  famille,
  nom,
  description,
  icone,
  cartes,
}: {
  index: number;
  famille: Famille;
  nom: string;
  description: string;
  icone: ReactNode;
  cartes: Record<string, EtatCarte>;
}) {
  const liste = ITEMS.filter((i) => i.famille === famille);
  if (!liste.length) return null;
  const maitrises = liste.filter((i) => estMaitrisee(cartes[i.id])).length;
  return (
    <Apparition index={index}>
      <BoutonAnime
        style={styles.ligne}
        onPress={() => router.push({ pathname: '/revision', params: { famille } })}>
        {icone}
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.ligneTitre}>{nom}</Text>
          <Text style={styles.ligneTexte}>{description}</Text>
          <View style={{ marginTop: 6 }}>
            <Jauge pourcentage={(maitrises / liste.length) * 100} couleur={C.primaire} fond={C.jaugeFond} hauteur={6} />
          </View>
        </View>
        <Text style={styles.ligneCompte}>
          {maitrises}/{liste.length}
        </Text>
      </BoutonAnime>
    </Apparition>
  );
}

function Stat({ valeur, label, icone: Icone }: { valeur: string; label: string; icone: LucideIcon }) {
  return (
    <View style={styles.stat}>
      <Icone size={24} color={C.primaire} strokeWidth={2.2} />
      <Text style={styles.statValeur}>{valeur}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, paddingBottom: 40, gap: 12 },
  bonjour: { fontSize: 28, fontWeight: '800', color: C.texte, lineHeight: 38 },
  sousTitre: { fontSize: 15, color: C.texte2, marginBottom: 8, lineHeight: 22 },
  hero: { backgroundColor: C.primaire, borderRadius: R.l, padding: 22, gap: 2 },
  heroLabel: { color: C.surPrimaire2, fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.2 },
  heroChiffre: { color: '#fff', fontSize: 58, fontFamily: P.extraGras, lineHeight: 70 },
  heroTexte: { color: '#fff', fontSize: 16, marginBottom: 14, lineHeight: 23 },
  bouton: {
    backgroundColor: C.rose,
    borderRadius: R.m,
    paddingVertical: 14,
    alignItems: 'center',
  },
  boutonTexte: { color: '#fff', fontSize: 17, fontWeight: '800' },
  stats: { flexDirection: 'row', gap: 12 },
  stat: { flex: 1, backgroundColor: C.carte, borderRadius: R.m, padding: 16, borderWidth: 1, borderColor: C.bordure },
  statValeur: { fontSize: 24, fontWeight: '800', color: C.texte, marginTop: 4 },
  statLabel: { fontSize: 13, color: C.texte2 },
  section: { fontSize: 19, fontWeight: '800', color: C.texte, marginTop: 14 },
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
  ligneTexte: { fontSize: 12.5, color: C.texte2, lineHeight: 18 },
  dedicaceLigne: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16 },
  dedicace: { fontSize: 13, color: C.texte2, fontStyle: 'italic' },
  ligneCompte: { fontSize: 13, fontWeight: '700', color: C.texte2 },
});
