import { setAudioModeAsync, useAudioPlayer, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';

const SON_BONNE = require('../../assets/sons/bonne-reponse.wav');
const SON_MAUVAISE = require('../../assets/sons/mauvaise-reponse.wav');

/** Rejoue un son depuis le début, sans jamais faire planter l'écran. */
function jouer(lecteur: AudioPlayer) {
  try {
    lecteur.seekTo(0);
    lecteur.play();
  } catch {
    // Un son raté n'empêche pas de réviser.
  }
}

/**
 * Son et vibration quand Grâce répond : un carillon et une vibration légère
 * pour une bonne réponse, un son grave et une vibration d'erreur sinon.
 */
export function useRetourReponse() {
  const bonne = useAudioPlayer(SON_BONNE);
  const mauvaise = useAudioPlayer(SON_MAUVAISE);

  useEffect(() => {
    // Se mêle à la musique en cours au lieu de la couper, et se tait en mode silencieux.
    setAudioModeAsync({ interruptionMode: 'mixWithOthers', playsInSilentMode: false }).catch(() => {});
  }, []);

  return (correct: boolean) => {
    jouer(correct ? bonne : mauvaise);
    Haptics.notificationAsync(
      correct ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
    ).catch(() => {});
  };
}
