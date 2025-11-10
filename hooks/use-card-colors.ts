import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

/**
 * Returns all card-related theme colors for the current color scheme
 */
export function useCardColors() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return {
    cardBackground: colors.cardBackground,
    cardBackgroundSolid: colors.cardBackgroundSolid,
    cardText: colors.cardText,
    cardSubtext: colors.cardSubtext,
    cardBorder: colors.cardBorder,
    cardGlow: colors.cardGlow,
    likeIndicator: colors.likeIndicator,
    dislikeIndicator: colors.dislikeIndicator,
    superLikeIndicator: colors.superLikeIndicator,
    likeText: colors.likeText,
    dislikeText: colors.dislikeText,
    superLikeText: colors.superLikeText,
    likeGlow: colors.likeGlow,
    dislikeGlow: colors.dislikeGlow,
    superLikeGlow: colors.superLikeGlow,
  };
}

