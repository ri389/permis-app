import { Poppins_400Regular } from '@expo-google-fonts/poppins/400Regular';
import { Poppins_400Regular_Italic } from '@expo-google-fonts/poppins/400Regular_Italic';
import { Poppins_500Medium } from '@expo-google-fonts/poppins/500Medium';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins/600SemiBold';
import { Poppins_700Bold } from '@expo-google-fonts/poppins/700Bold';
import { Poppins_800ExtraBold } from '@expo-google-fonts/poppins/800ExtraBold';

/** Fichiers de police chargés au démarrage (useFonts). */
export const POLICES = {
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
};

/** Famille Poppins correspondant à une graisse (sur Android, fontWeight ne suffit pas). */
export const P = {
  regulier: 'Poppins_400Regular',
  italique: 'Poppins_400Regular_Italic',
  moyen: 'Poppins_500Medium',
  demiGras: 'Poppins_600SemiBold',
  gras: 'Poppins_700Bold',
  extraGras: 'Poppins_800ExtraBold',
} as const;

export function famillePour(poids?: string | number, italique?: boolean) {
  const p = poids === 'bold' ? '700' : poids === 'normal' || poids === undefined ? '400' : String(poids);
  if (italique && p === '400') return P.italique;
  if (p === '500') return P.moyen;
  if (p === '600') return P.demiGras;
  if (p === '700') return P.gras;
  if (p === '800' || p === '900') return P.extraGras;
  return P.regulier;
}
