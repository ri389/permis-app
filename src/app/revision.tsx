import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SignIcon } from '@/components/sign-icon';
import { PRENOM, surnom } from '@/constants/perso';
import { C, R } from '@/constants/ui';
import { nomCategorie } from '@/data/categories';
import { PANNEAUX } from '@/data/panneaux';
import type { Categorie, Panneau } from '@/data/types';
import { useProgres } from '@/lib/progress';
import { melanger } from '@/lib/srs';

/** 4 propositions : la bonne + 3 pièges, de préférence de la même famille. */
function propositions(cible: Panneau): Panneau[] {
  const autres = PANNEAUX.filter((p) => p.id !== cible.id);
  const memeFamille = melanger(autres.filter((p) => p.categorie === cible.categorie));
  const reste = melanger(autres.filter((p) => p.categorie !== cible.categorie));
  return melanger([cible, ...[...memeFamille, ...reste].slice(0, 3)]);
}

export default function Revision() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ categorie?: Categorie; mode?: 'faibles' | 'libre' }>();
  const { construireSession, enregistrer } = useProgres();

  const [file, setFile] = useState<Panneau[]>(() => {
    if (params.mode === 'libre') return melanger(PANNEAUX).slice(0, 15);
    return construireSession({ categorie: params.categorie, faibles: params.mode === 'faibles' });
  });
  const [total] = useState(file.length);
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [dejaVus, setDejaVus] = useState<Set<string>>(new Set());
  const [bonnes, setBonnes] = useState(0);
  const [erreurs, setErreurs] = useState<Panneau[]>([]);

  const carte = file[index];
  const options = useMemo(() => (carte ? propositions(carte) : []), [carte]);
  const titre = params.categorie ? nomCategorie(params.categorie) : params.mode === 'faibles' ? 'Points faibles' : 'Révision';

  if (!total) {
    return (
      <View style={styles.centre}>
        <Stack.Screen options={{ title: titre }} />
        <Text style={styles.grosEmoji}>🎉</Text>
        <Text style={styles.finTitre}>Rien à réviser ici, {PRENOM}</Text>
        <Text style={styles.finTexte}>Tout est à jour. Reviens plus tard ou choisis une famille de panneaux.</Text>
        <BoutonPrincipal texte="Retour" onPress={() => router.back()} />
      </View>
    );
  }

  if (!carte) {
    const pourcentage = Math.round((bonnes / total) * 100);
    return (
      <View style={styles.centre}>
        <Stack.Screen options={{ title: titre }} />
        <Text style={styles.grosEmoji}>{pourcentage >= 80 ? '🏆' : pourcentage >= 50 ? '💪' : '📚'}</Text>
        <Text style={styles.finTitre}>
          {bonnes} / {total} du premier coup
        </Text>
        <Text style={styles.finTexte}>
          {pourcentage >= 80
            ? `Excellent ${PRENOM}, tu assures ! Ces panneaux reviendront plus tard pour bien les ancrer.`
            : pourcentage >= 50
              ? `Bien joué ${surnom(bonnes)} ! Les panneaux ratés reviendront plus vite pour être retravaillés.`
              : `Courage ${surnom(bonnes)}, c’est en se trompant qu’on retient. Les erreurs reviendront dès la prochaine session.`}
        </Text>
        {erreurs.length > 0 && (
          <View style={styles.erreurs}>
            <Text style={styles.erreursTitre}>À revoir</Text>
            {erreurs.map((p) => (
              <View key={p.id} style={styles.erreurLigne}>
                <SignIcon panneau={p} size={36} />
                <Text style={styles.erreurNom}>{p.nom}</Text>
              </View>
            ))}
          </View>
        )}
        <BoutonPrincipal texte="Terminer" onPress={() => router.back()} />
      </View>
    );
  }

  const repondu = choix !== null;
  const correct = choix === carte.id;
  // Les cartes ratées sont rajoutées après les `total` cartes de départ.
  const deuxiemeEssai = index >= total;

  function choisir(id: string) {
    if (repondu) return;
    setChoix(id);
    const ok = id === carte.id;
    // Seule la première tentative compte pour la progression.
    if (!dejaVus.has(carte.id)) {
      enregistrer(carte.id, ok);
      setDejaVus(new Set(dejaVus).add(carte.id));
      if (ok) setBonnes((b) => b + 1);
      else setErreurs((e) => [...e, carte]);
    }
    // Une carte ratée revient en fin de session, une seule fois.
    if (!ok && !dejaVus.has(carte.id)) setFile((f) => [...f, carte]);
  }

  function suivante() {
    setChoix(null);
    setIndex((i) => i + 1);
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: titre }} />
      <View style={styles.progression}>
        <View style={styles.barreFond}>
          <View style={[styles.barre, { width: `${(dejaVus.size / total) * 100}%` }]} />
        </View>
        <Text style={styles.compteur}>
          {Math.min(dejaVus.size + (repondu ? 0 : 1), total)} / {total}
        </Text>
      </View>

      <ScrollView contentContainerStyle={[styles.page, { paddingBottom: 110 + insets.bottom }]}>
        {deuxiemeEssai && (
          <View style={styles.pastilleEssai}>
            <Text style={styles.pastilleEssaiTexte}>Deuxième essai</Text>
          </View>
        )}
        <Text style={styles.question}>Que signifie ce panneau ?</Text>
        <View style={styles.illustration}>
          <SignIcon panneau={carte} size={190} />
        </View>

        {options.map((o, i) => {
          const estBonne = o.id === carte.id;
          const estChoisie = o.id === choix;
          const etat: EtatOption = !repondu
            ? 'neutre'
            : estBonne
              ? 'bonne'
              : estChoisie
                ? 'fausse'
                : 'eteinte';
          return (
            <OptionReponse
              key={o.id}
              lettre={LETTRES[i]}
              texte={o.nom}
              etat={etat}
              choisie={estChoisie}
              onPress={() => choisir(o.id)}
            />
          );
        })}

        {repondu && (
          <View style={[styles.explication, { borderColor: correct ? C.succes : C.erreur }]}>
            <Text style={[styles.verdict, { color: correct ? C.succes : C.erreur }]}>
              {correct ? `Bravo ${surnom(index)} !` : `Pas grave, c’était : ${carte.nom}`}
            </Text>
            <Text style={styles.texte}>{carte.signification}</Text>
            {carte.aRetenir && <Text style={styles.astuce}>💡 {carte.aRetenir}</Text>}
          </View>
        )}
      </ScrollView>

      {repondu && (
        <View style={[styles.pied, { paddingBottom: 16 + insets.bottom }]}>
          <BoutonPrincipal texte={index + 1 < file.length ? 'Suivant' : 'Voir le résultat'} onPress={suivante} />
        </View>
      )}
    </View>
  );
}

const LETTRES = ['A', 'B', 'C', 'D'];

type EtatOption = 'neutre' | 'bonne' | 'fausse' | 'eteinte';

/** Une proposition de réponse : secoue si elle est fausse, rebondit si elle est bonne et choisie. */
function OptionReponse({
  lettre,
  texte,
  etat,
  choisie,
  onPress,
}: {
  lettre: string;
  texte: string;
  etat: EtatOption;
  choisie: boolean;
  onPress: () => void;
}) {
  const decalage = useSharedValue(0);
  const echelle = useSharedValue(1);

  useEffect(() => {
    if (etat === 'fausse') {
      decalage.set(
        withSequence(
          withTiming(-8, { duration: 50 }),
          withRepeat(withTiming(8, { duration: 80 }), 3, true),
          withTiming(0, { duration: 50 }),
        ),
      );
    } else if (etat === 'bonne' && choisie) {
      echelle.set(withSequence(withTiming(1.04, { duration: 120 }), withSpring(1)));
    }
  }, [etat, choisie, decalage, echelle]);

  const animation = useAnimatedStyle(() => ({
    transform: [{ translateX: decalage.get() }, { scale: echelle.get() }],
  }));

  const couleurLettre =
    etat === 'bonne' ? C.succes : etat === 'fausse' ? C.erreur : C.primaire;

  return (
    <Animated.View style={[animation, etat === 'eteinte' && { opacity: 0.5 }]}>
      <Pressable
        disabled={etat !== 'neutre'}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${lettre}. ${texte}`}
        style={({ pressed }) => [
          styles.option,
          pressed && { backgroundColor: C.primaireClair },
          etat === 'bonne' && { backgroundColor: C.succesClair, borderColor: C.succes },
          etat === 'fausse' && { backgroundColor: C.erreurClair, borderColor: C.erreur },
        ]}>
        <View
          style={[
            styles.lettre,
            { borderColor: couleurLettre },
            (etat === 'bonne' || etat === 'fausse') && { backgroundColor: couleurLettre },
          ]}>
          <Text
            style={[
              styles.lettreTexte,
              { color: etat === 'bonne' || etat === 'fausse' ? '#fff' : couleurLettre },
            ]}>
            {etat === 'bonne' ? '✓' : etat === 'fausse' ? '✗' : lettre}
          </Text>
        </View>
        <Text style={styles.optionTexte}>{texte}</Text>
      </Pressable>
    </Animated.View>
  );
}

function BoutonPrincipal({ texte, onPress }: { texte: string; onPress: () => void }) {
  return (
    <Pressable style={({ pressed }) => [styles.bouton, pressed && { opacity: 0.85 }]} onPress={onPress}>
      <Text style={styles.boutonTexte}>{texte}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 10 },
  progression: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 8 },
  barreFond: { flex: 1, height: 8, borderRadius: 4, backgroundColor: C.jaugeFond, overflow: 'hidden' },
  barre: { height: 8, borderRadius: 4, backgroundColor: C.primaire },
  compteur: { fontSize: 14, fontWeight: '700', color: C.texte2, minWidth: 44, textAlign: 'right' },
  pastilleEssai: {
    alignSelf: 'center',
    backgroundColor: C.astuceFond,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  pastilleEssaiTexte: { fontSize: 13, fontWeight: '700', color: C.astuceTexte },
  question: { fontSize: 20, fontWeight: '800', color: C.texte, textAlign: 'center' },
  illustration: {
    alignItems: 'center',
    paddingVertical: 20,
    marginVertical: 4,
    backgroundColor: C.carte,
    borderRadius: R.l,
    borderWidth: 1,
    borderColor: C.bordure,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.carte,
    borderRadius: R.m,
    borderWidth: 2,
    borderColor: C.bordure,
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  lettre: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lettreTexte: { fontSize: 15, fontWeight: '800' },
  optionTexte: { flex: 1, fontSize: 16, fontWeight: '600', color: C.texte },
  explication: { backgroundColor: C.carte, borderRadius: R.m, borderLeftWidth: 5, padding: 16, gap: 8, marginTop: 6 },
  verdict: { fontSize: 17, fontWeight: '800' },
  texte: { fontSize: 15, lineHeight: 22, color: C.texte },
  astuce: { fontSize: 15, lineHeight: 22, color: C.astuceTexte },
  pied: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: C.fond,
    borderTopWidth: 1,
    borderTopColor: C.bordure,
  },
  bouton: {
    backgroundColor: C.primaire,
    borderRadius: R.m,
    paddingVertical: 15,
    paddingHorizontal: 28,
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  boutonTexte: { color: '#fff', fontSize: 17, fontWeight: '800' },
  centre: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, gap: 12 },
  grosEmoji: { fontSize: 64 },
  finTitre: { fontSize: 24, fontWeight: '800', color: C.texte, textAlign: 'center' },
  finTexte: { fontSize: 16, color: C.texte2, textAlign: 'center', lineHeight: 23, marginBottom: 8 },
  erreurs: { alignSelf: 'stretch', backgroundColor: C.carte, borderRadius: R.m, padding: 14, gap: 8, marginBottom: 8 },
  erreursTitre: { fontSize: 15, fontWeight: '800', color: C.texte },
  erreurLigne: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  erreurNom: { fontSize: 15, color: C.texte, flex: 1 },
});
