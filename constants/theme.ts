/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

type GradientColors = readonly [string, string, ...string[]];

export const Colors = {
  light: {
    text: '#11181C',
    background: '#F5F7FA',
    backgroundGradient: ['#E8F4F8', '#F0E6FF', '#FFE5F1'] as const satisfies GradientColors,
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    // Pastel colors for swipeable cards
    cardBackground: '#FFFFFF',
    cardBorder: '#E8EAED',
    cardShadow: 'rgba(0, 0, 0, 0.1)',
    likeIndicator: '#B5E5CF', // Soft mint green
    dislikeIndicator: '#FFD4D4', // Soft pink
    likeText: '#4CAF50',
    dislikeText: '#F44336',
    cardText: '#2C3E50',
    cardSubtext: '#7F8C8D',
  },
  dark: {
    text: '#ECEDEE',
    background: '#0F0F23',
    backgroundGradient: ['#1a1a2e', '#16213e', '#0f3460'] as const satisfies GradientColors,
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // Pastel colors for swipeable cards (dark mode)
    cardBackground: '#1E293B',
    cardBorder: '#334155',
    cardShadow: 'rgba(0, 0, 0, 0.4)',
    likeIndicator: '#4A7C59', // Darker mint green
    dislikeIndicator: '#7A4A4A', // Darker pink
    likeText: '#81C784',
    dislikeText: '#E57373',
    cardText: '#E2E8F0',
    cardSubtext: '#94A3B8',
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
