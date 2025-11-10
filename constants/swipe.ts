import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Maximum number of cards visible in the stack at once
 */
export const MAX_VISIBLE_CARDS = 3;

/**
 * Horizontal swipe threshold as a percentage of screen width
 */
export const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

/**
 * Vertical swipe threshold for super like (negative value for upward swipe)
 */
export const SWIPE_UP_THRESHOLD = -150;

/**
 * Maximum rotation angle in degrees when swiping
 */
export const ROTATION_MAX = 15;

/**
 * Screen dimensions
 */
export const SCREEN_DIMENSIONS = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
} as const;

/**
 * Spring animation configuration for swipe animations
 */
export const SPRING_CONFIG = {
  damping: 20,
  stiffness: 90,
} as const;

/**
 * Delay in milliseconds before processing swipe completion
 */
export const SWIPE_COMPLETION_DELAY = 300;

/**
 * Minimum distance in pixels before gesture is recognized
 */
export const GESTURE_MIN_DISTANCE = 10;

/**
 * Card dimensions and spacing
 */
export const CARD_DIMENSIONS = {
  width: SCREEN_WIDTH - 20,
  height: SCREEN_HEIGHT * 0.75,
  borderRadius: 28,
} as const;

/**
 * Translation multipliers for swipe animations
 */
export const SWIPE_MULTIPLIERS = {
  horizontal: 1.5,
  vertical: 1.5,
  verticalDown: 0.5,
  verticalDownMax: 200,
} as const;

