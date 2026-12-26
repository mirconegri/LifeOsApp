// src/ui/type.js
//
// Ready-made Space Grotesk text styles.
//
// Android ignores `fontWeight` when a custom fontFamily is set, so each
// weight is its own family name and each role is a complete style object.
// Never set fontFamily in a screen: import TEXT and spread/array-merge.
//
// Every role carries M3.onSurface by default: a Text with no colour
// renders black, which is illegible on the dark scheme. Override by
// putting a colour style after the role in the style array.
//
// Usage:
//   <Text style={[TEXT.titleLarge, { color: M3.onSurfaceVariant }]}>Today</Text>

import { StyleSheet } from 'react-native';
import { M3 } from '../config/colors';

export const FONTS = {
  regular:  'SpaceGrotesk_400Regular',
  medium:   'SpaceGrotesk_500Medium',
  semiBold: 'SpaceGrotesk_600SemiBold',
  bold:     'SpaceGrotesk_700Bold',
};

// M3 role -> Space Grotesk weight.
// M3 "emphasized" variants are the 600/700 entry points below.
export const TEXT = StyleSheet.create({
  headlineLarge:   { fontFamily: FONTS.regular,  fontSize: 32, lineHeight: 40, letterSpacing: 0, color: M3.onSurface },
  headlineMedium:  { fontFamily: FONTS.regular,  fontSize: 28, lineHeight: 36, letterSpacing: 0, color: M3.onSurface },
  headlineSmall:   { fontFamily: FONTS.regular,  fontSize: 24, lineHeight: 32, letterSpacing: 0, color: M3.onSurface },
  titleLarge:      { fontFamily: FONTS.regular,  fontSize: 22, lineHeight: 28, letterSpacing: 0, color: M3.onSurface },
  titleLargeEmphasized: { fontFamily: FONTS.medium, fontSize: 22, lineHeight: 28, letterSpacing: 0, color: M3.onSurface },
  titleMedium:     { fontFamily: FONTS.medium,   fontSize: 16, lineHeight: 24, letterSpacing: 0.15, color: M3.onSurface },
  titleSmall:      { fontFamily: FONTS.medium,   fontSize: 14, lineHeight: 20, letterSpacing: 0.1, color: M3.onSurface },
  bodyLarge:       { fontFamily: FONTS.regular,  fontSize: 16, lineHeight: 24, letterSpacing: 0.5, color: M3.onSurface },
  bodyMedium:      { fontFamily: FONTS.regular,  fontSize: 14, lineHeight: 20, letterSpacing: 0.25, color: M3.onSurface },
  bodySmall:       { fontFamily: FONTS.regular,  fontSize: 12, lineHeight: 16, letterSpacing: 0.4, color: M3.onSurface },
  labelLarge:      { fontFamily: FONTS.medium,   fontSize: 14, lineHeight: 20, letterSpacing: 0.1, color: M3.onSurface },
  labelMedium:     { fontFamily: FONTS.medium,   fontSize: 12, lineHeight: 16, letterSpacing: 0.5, color: M3.onSurface },
  labelSmall:      { fontFamily: FONTS.medium,   fontSize: 11, lineHeight: 16, letterSpacing: 0.5, color: M3.onSurface },
});

export const TEXT_EMPHASIZED = StyleSheet.create({
  headlineLarge:  { fontFamily: FONTS.semiBold, fontSize: 32, lineHeight: 40, color: M3.onSurface },
  headlineMedium: { fontFamily: FONTS.semiBold, fontSize: 28, lineHeight: 36, color: M3.onSurface },
  titleLarge:     { fontFamily: FONTS.semiBold, fontSize: 22, lineHeight: 28, color: M3.onSurface },
  titleMedium:    { fontFamily: FONTS.semiBold, fontSize: 16, lineHeight: 24, letterSpacing: 0.15, color: M3.onSurface },
  labelLarge:     { fontFamily: FONTS.semiBold, fontSize: 14, lineHeight: 20, letterSpacing: 0.1, color: M3.onSurface },
  bodyMedium:     { fontFamily: FONTS.medium,   fontSize: 14, lineHeight: 20, letterSpacing: 0.25, color: M3.onSurface },
});
