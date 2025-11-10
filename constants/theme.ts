/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

type GradientColors = readonly [string, string, ...string[]];

export const Colors = {
  light: {
    text: '#2D3748',
    background: '#FAF5FF',
    // Light, warm gradient: Soft lavender → Soft peach → Soft cream
    backgroundGradient: ['#FAF5FF', '#FDF2F8', '#FFF7ED', '#F0FDF4'] as const satisfies GradientColors,
    tint: '#A78BFA',
    icon: '#718096',
    tabIconDefault: '#A0AEC0',
    tabIconSelected: '#A78BFA',
    // Light, cohesive card colors
    cardBackground: 'rgba(255, 255, 255, 0.85)',
    cardBackgroundSolid: 'rgba(255, 255, 255, 0.95)',
    cardBorder: 'rgba(237, 242, 247, 0.6)',
    cardShadow: 'rgba(0, 0, 0, 0.06)',
    cardGlow: 'rgba(167, 139, 250, 0.12)',
    // Soft, harmonious action colors
    likeIndicator: '#68D391',
    dislikeIndicator: '#FC8181',
    superLikeIndicator: '#A78BFA',
    likeText: '#48BB78',
    dislikeText: '#F56565',
    superLikeText: '#9F7AEA',
    // Subtle glow colors
    likeGlow: 'rgba(104, 211, 145, 0.18)',
    dislikeGlow: 'rgba(252, 129, 129, 0.18)',
    superLikeGlow: 'rgba(167, 139, 250, 0.22)',
    cardText: '#2D3748',
    cardSubtext: '#718096',
  },
  dark: {
    text: '#E2E8F0',
    background: '#1A202C',
    // Soft dark gradient: Warm dark → Soft dark purple → Soft dark blue
    backgroundGradient: ['#1A202C', '#2D1B69', '#1E3A8A', '#1A202C'] as const satisfies GradientColors,
    tint: '#C4B5FD',
    icon: '#A0AEC0',
    tabIconDefault: '#718096',
    tabIconSelected: '#C4B5FD',
    // Dark mode card colors - soft and cohesive
    cardBackground: 'rgba(45, 55, 72, 0.7)',
    cardBackgroundSolid: 'rgba(26, 32, 44, 0.95)',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
    cardGlow: 'rgba(196, 181, 253, 0.15)',
    // Soft action colors for dark mode
    likeIndicator: '#68D391',
    dislikeIndicator: '#FC8181',
    superLikeIndicator: '#C4B5FD',
    likeText: '#48BB78',
    dislikeText: '#F56565',
    superLikeText: '#A78BFA',
    // Subtle glow colors for dark mode
    likeGlow: 'rgba(104, 211, 145, 0.2)',
    dislikeGlow: 'rgba(252, 129, 129, 0.2)',
    superLikeGlow: 'rgba(196, 181, 253, 0.25)',
    cardText: '#E2E8F0',
    cardSubtext: '#CBD5E0',
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
