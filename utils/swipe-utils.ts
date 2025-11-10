import { SWIPE_THRESHOLD, SWIPE_UP_THRESHOLD } from '@/constants/swipe';

/**
 * Determines if a swipe gesture should trigger a left swipe
 */
export function shouldSwipeLeft(translationX: number, translationY: number): boolean {
  return translationX < -SWIPE_THRESHOLD && Math.abs(translationY) < Math.abs(translationX);
}

/**
 * Determines if a swipe gesture should trigger a right swipe
 */
export function shouldSwipeRight(translationX: number, translationY: number): boolean {
  return translationX > SWIPE_THRESHOLD && Math.abs(translationY) < Math.abs(translationX);
}

/**
 * Determines if a swipe gesture should trigger a top (super like) swipe
 */
export function shouldSwipeTop(translationX: number, translationY: number): boolean {
  return (
    translationY < SWIPE_UP_THRESHOLD &&
    Math.abs(translationY) > Math.abs(translationX) * 0.5
  );
}

/**
 * Clamps a translation value within specified bounds
 */
export function clampTranslation(
  value: number,
  min: number,
  max: number
): number {
  return Math.max(min, Math.min(max, value));
}

