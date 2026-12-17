import { router, Stack, useLocalSearchParams } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import BookOpen from 'lucide-react-native/icons/book-open';
import Check from 'lucide-react-native/icons/check';
import Dumbbell from 'lucide-react-native/icons/dumbbell';
import PartyPopper from 'lucide-react-native/icons/party-popper';
import Trophy from 'lucide-react-native/icons/trophy';
import X from 'lucide-react-native/icons/x';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInRight,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ARetenir } from '@/components/a-retenir';
import { BoutonAnime, Jauge } from '@/components/anime';
import { ItemIcon } from '@/components/item-icon';
import { PastilleNouveauCode } from '@/components/pastille-nouveau-code';
import { Scene } from '@/components/scene';
import { SignIcon } from '@/components/sign-icon';
import { Text } from '@/components/texte';
import { PRENOM, surnom } from '@/constants/perso';
import { C, R } from '@/constants/ui';
import { ITEMS, nomFamille, titreItem, type Famille, type Item } from '@/data/items';
import { PANNEAUX, trouverPanneau } from '@/data/panneaux';
import type { Panneau } from '@/data/types';
import { useProgres } from '@/lib/progress';
import { useRetourReponse } from '@/lib/retours';
import { melanger } from '@/lib/srs';

type Option = { cle: string; texte: string };

/** 4 noms de panneaux : le bon + 3 pièges, de préférence de la même famille. */
function propositionsPanneau(cible: Panneau): Option[] {
  const autres = PANNEAUX.filter((p) => p.id !== cible.id);
  const memeFamille = melanger(autres.filter((p) => p.categorie === cible.categorie));
  const reste = melanger(autres.filter((p) => p.categorie !== cible.categorie));
  return melanger([cible, ...[...memeFamille, ...reste].slice(0, 3)]).map((p) => ({ cle: p.id, texte: p.nom }));
}

/** Propositions d'un élément et clé de la bonne réponse. */
function preparer(item: Item): { options: Option[]; bonne: string } {
  if (item.type === 'panneau') return { options: propositionsPanneau(item.panneau), bonne: item.id };
  const { reponse, pieges } = item.question;
  return { options: melanger([reponse, ...pieges]).map((t) => ({ cle: t, texte: t })), bonne: reponse };
}

export default function Revision() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ famille?: Famille; mode?: 'faibles' | 'libre' }>();
  const { construireSession, enregistrer } = useProgres();

  const [file, setFile] = useState<Item[]>(() => {
    if (params.mode === 'libre') return melanger(ITEMS).slice(0, 15);
    return construireSession({ famille: params.famille, faibles: params.mode === 'faibles' });
  });
  const [total] = useState(file.length);
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [dejaVus, setDejaVus] = useState<Set<string>>(new Set());
  const [bonnes, setBonnes] = useState(0);
  const [erreurs, setErreurs] = useState<Item[]>([]);
  const retourReponse = useRetourReponse();

  const carte = file[index];
  const { options, bonne } = useMemo(() => (carte ? preparer(carte) : { options: [], bonne: '' }), [carte]);
  const titre = params.famille ? nomFamille(params.famille) : params.mode === 'faibles' ? 'Points faibles' : 'Révision';

  if (!total) {
    return (
      <View style={styles.centre}>
        <Stack.Screen options={{ title: titre }} />
        <GrandeIcone icone={PartyPopper} />
        <Text style={styles.finTitre}>Rien à réviser ici, {PRENOM}</Text>
        <Text style={styles.finTexte}>Tout est à jour. Reviens plus tard ou choisis une famille à réviser.</Text>
        <BoutonPrincipal texte="Retour" onPress={() => router.back()} />
      </View>
    );
  }

  if (!carte) {
    const pourcentage = Math.round((bonnes / total) * 100);
    return (
      <ScrollView contentContainerStyle={[styles.centre, { flexGrow: 1, paddingBottom: 28 + insets.bottom }]}>
        <Stack.Screen options={{ title: titre }} />
        <GrandeIcone icone={pourcentage >= 80 ? Trophy : pourcentage >= 50 ? Dumbbell : BookOpen} />
        <Text style={styles.finTitre}>
          {bonnes} / {total} du premier coup
        </Text>
        <Text style={styles.finTexte}>
          {pourcentage >= 80
            ? `Excellent ${PRENOM}, tu assures ! Ces questions reviendront plus tard pour bien les ancrer.`
            : pourcentage >= 50
              ? `Bien joué ${surnom(bonnes)} ! Les erreurs reviendront plus vite pour être retravaillées.`
              : `Courage ${surnom(bonnes)}, c’est en se trompant qu’on retient. Les erreurs reviendront dès la prochaine session.`}
        </Text>
        {erreurs.length > 0 && (
          <View style={styles.erreurs}>
            <Text style={styles.erreursTitre}>À revoir</Text>
            {erreurs.map((e) => (
              <View key={e.id} style={styles.erreurLigne}>
                <ItemIcon item={e} size={36} />
                <Text style={styles.erreurNom}>{titreItem(e)}</Text>
              </View>
            ))}
          </View>
        )}
        <BoutonPrincipal texte="Terminer" onPress={() => router.back()} />
      </ScrollView>
    );
  }

  const repondu = choix !== null;
  const correct = choix === bonne;
  // Les cartes ratées sont rajoutées après les `total` cartes de départ.
  const deuxiemeEssai = index >= total;
  const texteBonne = options.find((o) => o.cle === bonne)?.texte ?? '';
  const explication = carte.type === 'panneau' ? carte.panneau.signification : carte.question.explication;
  const aRetenir = carte.type === 'panneau' ? carte.panneau.aRetenir : carte.question.aRetenir;

  function choisir(cle: string) {
    if (repondu) return;
    setChoix(cle);
    const ok = cle === bonne;
    retourReponse(ok);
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
        <View style={{ flex: 1 }}>
          <Jauge pourcentage={(dejaVus.size / total) * 100} couleur={C.primaire} fond={C.jaugeFond} />
        </View>
        <Text style={styles.compteur}>
          {Math.min(dejaVus.size + (repondu ? 0 : 1), total)} / {total}
        </Text>
      </View>

      <ScrollView contentContainerStyle={[styles.page, { paddingBottom: 110 + insets.bottom }]}>
        <Animated.View key={`${carte.id}-${index}`} entering={FadeInRight.duration(300)} style={{ gap: 10 }}>
          {(deuxiemeEssai || (carte.type === 'question' && carte.question.nouveauCode)) && (
            <View style={styles.pastilles}>
              {deuxiemeEssai && (
                <View style={styles.pastilleEssai}>
                  <Text style={styles.pastilleEssaiTexte}>Deuxième essai</Text>
                </View>
              )}
              {carte.type === 'question' && carte.question.nouveauCode && <PastilleNouveauCode />}
            </View>
          )}
          <EnonceCarte item={carte} />
  
          {options.map((o, i) => {
            const estBonne = o.cle === bonne;
            const estChoisie = o.cle === choix;
            const etat: EtatOption = !repondu
              ? 'neutre'
              : estBonne
                ? 'bonne'
                : estChoisie
                  ? 'fausse'
                  : 'eteinte';
            return (
              <OptionReponse
                key={o.cle}
                lettre={LETTRES[i]}
                texte={o.texte}
                etat={etat}
                choisie={estChoisie}
                onPress={() => choisir(o.cle)}
              />
            );
          })}
        </Animated.View>

        {repondu && (
          <Animated.View
            entering={FadeInUp.duration(320)}
            style={[styles.explication, { borderColor: correct ? C.succes : C.erreur }]}>
            <Text style={[styles.verdict, { color: correct ? C.succes : C.erreur }]}>
              {correct ? `Bravo ${surnom(index)} !` : `Pas grave, c’était : ${texteBonne}`}
            </Text>
            <Text style={styles.texte}>{explication}</Text>
            {aRetenir && <ARetenir texte={aRetenir} compact />}
          </Animated.View>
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

/** Question et illustration en haut de la carte. */
function EnonceCarte({ item }: { item: Item }) {
  if (item.type === 'panneau') {
    return (
      <>
        <Text style={styles.question}>Que signifie ce panneau ?</Text>
        <View style={styles.illustration}>
          <SignIcon panneau={item.panneau} size={190} />
        </View>
      </>
    );
  }
  const { enonce, scene, panneau } = item.question;
  const signe = panneau ? trouverPanneau(panneau) : undefined;
  return (
    <>
      {(scene || signe) && (
        <View style={styles.illustration}>
          {scene ? <Scene scene={scene} largeur={260} /> : signe && <SignIcon panneau={signe} size={150} />}
        </View>
      )}
      <Text style={[styles.question, { textAlign: 'left', fontSize: 18 }]}>{enonce}</Text>
    </>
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
          {etat === 'bonne' ? (
            <Check size={18} color="#fff" strokeWidth={3} />
          ) : etat === 'fausse' ? (
            <X size={18} color="#fff" strokeWidth={3} />
          ) : (
            <Text style={[styles.lettreTexte, { color: couleurLettre }]}>{lettre}</Text>
          )}
        </View>
        <Text style={styles.optionTexte}>{texte}</Text>
      </Pressable>
    </Animated.View>
  );
}

/** Grande icône ronde des écrans de fin, qui arrive avec un petit rebond. */
function GrandeIcone({ icone: Icone }: { icone: LucideIcon }) {
  return (
    <Animated.View entering={ZoomIn.springify().damping(10)} style={styles.grandeIcone}>
      <Icone size={44} color={C.primaire} strokeWidth={2} />
    </Animated.View>
  );
}

function BoutonPrincipal({ texte, onPress }: { texte: string; onPress: () => void }) {
  return (
    <BoutonAnime style={styles.bouton} onPress={onPress}>
      <Text style={styles.boutonTexte}>{texte}</Text>
    </BoutonAnime>
  );
}

const styles = StyleSheet.create({
  page: { padding: 20, gap: 10 },
  progression: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 8 },
  compteur: { fontSize: 14, fontWeight: '700', color: C.texte2, minWidth: 44, textAlign: 'right' },
  pastilles: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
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
  grandeIcone: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: C.primaireClair,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  finTitre: { fontSize: 24, fontWeight: '800', color: C.texte, textAlign: 'center' },
  finTexte: { fontSize: 16, color: C.texte2, textAlign: 'center', lineHeight: 23, marginBottom: 8 },
  erreurs: { alignSelf: 'stretch', backgroundColor: C.carte, borderRadius: R.m, padding: 14, gap: 8, marginBottom: 8 },
  erreursTitre: { fontSize: 15, fontWeight: '800', color: C.texte },
  erreurLigne: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  erreurNom: { fontSize: 15, color: C.texte, flex: 1 },
});
