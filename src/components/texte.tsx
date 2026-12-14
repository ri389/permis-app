import { Text as TexteNatif, StyleSheet, type TextProps } from 'react-native';

import { famillePour } from '@/constants/polices';

/**
 * Text en Poppins : la graisse demandée (fontWeight) choisit le bon fichier de police.
 * À utiliser à la place du Text de react-native partout dans l'appli.
 */
export function Text({ style, ...props }: TextProps) {
  const plat = StyleSheet.flatten(style) ?? {};
  const fontFamily = plat.fontFamily ?? famillePour(plat.fontWeight, plat.fontStyle === 'italic');
  return <TexteNatif {...props} style={[style, { fontFamily, fontWeight: 'normal', fontStyle: 'normal' }]} />;
}
