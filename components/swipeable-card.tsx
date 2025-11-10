import {
    CARD_DIMENSIONS,
    GESTURE_MIN_DISTANCE,
    ROTATION_MAX,
    SCREEN_DIMENSIONS,
    SPRING_CONFIG,
    SWIPE_MULTIPLIERS,
    SWIPE_THRESHOLD,
    SWIPE_UP_THRESHOLD,
} from '@/constants/swipe';
import { useCardColors } from '@/hooks/use-card-colors';
import { Card } from '@/types/card';
import { clampTranslation, shouldSwipeLeft, shouldSwipeRight, shouldSwipeTop } from '@/utils/swipe-utils';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = SCREEN_DIMENSIONS;

interface SwipeableCardProps {
  card: Card;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeTop?: () => void;
  index: number;
  isActive: boolean;
}

export interface SwipeableCardRef {
  swipeLeft: () => void;
  swipeRight: () => void;
  swipeTop: () => void;
}

export const SwipeableCard = React.memo(forwardRef<SwipeableCardRef, SwipeableCardProps>(({
  card,
  onSwipeLeft,
  onSwipeRight,
  onSwipeTop,
  index,
  isActive,
}, ref) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const isGestureActive = useSharedValue(false);
  const colors = useCardColors();

  const performSwipeTop = useCallback(() => {
    translateY.value = withSpring(-SCREEN_HEIGHT * SWIPE_MULTIPLIERS.vertical, SPRING_CONFIG);
    translateX.value = withSpring(0, SPRING_CONFIG);
    if (onSwipeTop) {
      scheduleOnRN(onSwipeTop);
    }
  }, [onSwipeTop, translateX, translateY]);

  const performSwipeLeft = useCallback(() => {
    translateX.value = withSpring(-SCREEN_WIDTH * SWIPE_MULTIPLIERS.horizontal, SPRING_CONFIG);
    translateY.value = withSpring(0, SPRING_CONFIG);
    if (onSwipeLeft) {
      scheduleOnRN(onSwipeLeft);
    }
  }, [onSwipeLeft, translateX, translateY]);

  const performSwipeRight = useCallback(() => {
    translateX.value = withSpring(SCREEN_WIDTH * SWIPE_MULTIPLIERS.horizontal, SPRING_CONFIG);
    translateY.value = withSpring(0, SPRING_CONFIG);
    if (onSwipeRight) {
      scheduleOnRN(onSwipeRight);
    }
  }, [onSwipeRight, translateX, translateY]);

  useImperativeHandle(ref, () => ({
    swipeLeft: performSwipeLeft,
    swipeRight: performSwipeRight,
    swipeTop: performSwipeTop,
  }), [performSwipeLeft, performSwipeRight, performSwipeTop]);

  const panGesture = Gesture.Pan()
    .enabled(isActive)
    .minDistance(GESTURE_MIN_DISTANCE)
    .onStart(() => {
      isGestureActive.value = true;
    })
    .onUpdate((event) => {
      translateX.value = clampTranslation(
        event.translationX,
        -SCREEN_WIDTH * SWIPE_MULTIPLIERS.horizontal,
        SCREEN_WIDTH * SWIPE_MULTIPLIERS.horizontal
      );
      translateY.value = clampTranslation(
        event.translationY,
        -SCREEN_HEIGHT * SWIPE_MULTIPLIERS.verticalDown,
        SWIPE_MULTIPLIERS.verticalDownMax
      );
    })
    .onEnd((event) => {
      isGestureActive.value = false;

      if (shouldSwipeTop(event.translationX, event.translationY) && onSwipeTop) {
        performSwipeTop();
      } else if (shouldSwipeLeft(event.translationX, event.translationY) && onSwipeLeft) {
        performSwipeLeft();
      } else if (shouldSwipeRight(event.translationX, event.translationY) && onSwipeRight) {
        performSwipeRight();
      } else {
        translateX.value = withSpring(0, SPRING_CONFIG);
        translateY.value = withSpring(0, SPRING_CONFIG);
      }
    });

  const animatedCardStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
      [-ROTATION_MAX, 0, ROTATION_MAX],
      Extrapolation.CLAMP
    );

    const maxTranslation = Math.max(Math.abs(translateX.value), Math.abs(translateY.value));
    const opacity = interpolate(
      maxTranslation,
      [0, SWIPE_THRESHOLD],
      [1, 0.7],
      Extrapolation.CLAMP
    );

    // Scale down inactive cards based on their position in the stack
    const scale = isActive
      ? interpolate(
          maxTranslation,
          [0, SWIPE_THRESHOLD],
          [1, 0.95],
          Extrapolation.CLAMP
        )
      : 0.95 - index * 0.05;

    // Subtle glow intensity based on gesture
    const glowOpacity = interpolate(
      maxTranslation,
      [0, SWIPE_THRESHOLD],
      [0.15, 0.3],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
        { scale },
      ],
      opacity: isActive ? opacity : 1 - index * 0.1,
      shadowOpacity: isActive ? 0.2 + glowOpacity * 0.15 : 0.15,
    };
  });

  const animatedLikeStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    );

    const scale = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0.5, 1.1],
      Extrapolation.CLAMP
    );

    const glowIntensity = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
      shadowOpacity: 0.2 + glowIntensity * 0.3,
    };
  });

  const animatedDislikeStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP
    );

    const scale = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1.1, 0.5],
      Extrapolation.CLAMP
    );

    const glowIntensity = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
      shadowOpacity: 0.2 + glowIntensity * 0.3,
    };
  });

  const animatedSuperLikeStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateY.value,
      [SWIPE_UP_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP
    );

    const scale = interpolate(
      translateY.value,
      [SWIPE_UP_THRESHOLD, 0],
      [1.1, 0.5],
      Extrapolation.CLAMP
    );

    const glowIntensity = interpolate(
      translateY.value,
      [SWIPE_UP_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
      shadowOpacity: 0.25 + glowIntensity * 0.25,
    };
  });

  const getCardBackground = () => {
    return card.color ?? colors.cardBackground;
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: getCardBackground(),
            zIndex: 10 - index,
            shadowColor: colors.cardGlow,
          },
          animatedCardStyle,
        ]}
      >
        <View style={[styles.glassOverlay, { backgroundColor: colors.cardBackground }]} />
        
        <View style={styles.cardContent}>
          <Text style={[styles.cardTitle, { color: colors.cardText }]}>{card.title}</Text>
          <Text style={[styles.cardDescription, { color: colors.cardSubtext }]}>
            {card.description}
          </Text>
        </View>

        <Animated.View
          style={[
            styles.indicator,
            styles.likeIndicator,
            {
              backgroundColor: colors.likeIndicator,
              borderColor: colors.likeText,
              shadowColor: colors.likeGlow,
            },
            animatedLikeStyle,
          ]}
        >
          <Text style={[styles.indicatorText, { color: colors.likeText }]}>LIKE</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.indicator,
            styles.dislikeIndicator,
            {
              backgroundColor: colors.dislikeIndicator,
              borderColor: colors.dislikeText,
              shadowColor: colors.dislikeGlow,
            },
            animatedDislikeStyle,
          ]}
        >
          <Text style={[styles.indicatorText, { color: colors.dislikeText }]}>NOPE</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.indicator,
            styles.superLikeIndicator,
            {
              backgroundColor: colors.superLikeIndicator,
              borderColor: colors.superLikeIndicator,
              shadowColor: colors.superLikeGlow,
            },
            animatedSuperLikeStyle,
          ]}
        >
          <Text style={[styles.indicatorText, { color: colors.superLikeText }]}>⭐ SUPER</Text>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}));

SwipeableCard.displayName = 'SwipeableCard';

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: CARD_DIMENSIONS.width,
    height: CARD_DIMENSIONS.height,
    borderRadius: CARD_DIMENSIONS.borderRadius,
    borderWidth: 0,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  glassOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: CARD_DIMENSIONS.borderRadius,
  },
  cardContent: {
    flex: 1,
    padding: 32,
    justifyContent: 'center',
    zIndex: 1,
  },
  cardTitle: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  cardDescription: {
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  indicator: {
    position: 'absolute',
    top: 50,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 2,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 8,
    elevation: 6,
    zIndex: 2,
  },
  likeIndicator: {
    right: 20,
  },
  dislikeIndicator: {
    left: 20,
  },
  superLikeIndicator: {
    top: 60,
    alignSelf: 'center',
  },
  indicatorText: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});

