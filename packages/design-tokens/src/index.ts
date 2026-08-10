import tokensData from './tokens.json' with { type: 'json' };

export const tokens = tokensData;

export type ColorToken = keyof typeof tokens.colors;
export type TypographyToken = keyof typeof tokens.typography;
export type SpacingToken = keyof typeof tokens.spacing;
export type BorderRadiusToken = keyof typeof tokens.borderRadius;
export type ShadowToken = keyof typeof tokens.shadows;

export default tokens;
