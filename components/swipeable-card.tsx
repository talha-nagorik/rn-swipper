import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Card } from '@/types/card';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const SWIPE_UP_THRESHOLD = -150;
const ROTATION_MAX = 15;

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
  const colorScheme = useColorScheme() ?? 'light';
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const isGestureActive = useSharedValue(false);

  const cardBackground = Colors[colorScheme].cardBackground;
  const cardBorder = Colors[colorScheme].cardBorder;
  const cardText = Colors[colorScheme].cardText;
  const cardSubtext = Colors[colorScheme].cardSubtext;
  const likeIndicator = Colors[colorScheme].likeIndicator;
  const dislikeIndicator = Colors[colorScheme].dislikeIndicator;
  const likeText = Colors[colorScheme].likeText;
  const dislikeText = Colors[colorScheme].dislikeText;
  const superLikeColor = '#4A90E2'; // Blue for super like

  const performSwipeTop = useCallback(() => {
    translateY.value = withSpring(-SCREEN_HEIGHT * 1.5, {
      damping: 20,
      stiffness: 90,
    });
    translateX.value = withSpring(0, {
      damping: 20,
      stiffness: 90,
    });
    if (onSwipeTop) {
      scheduleOnRN(onSwipeTop);
    }
  }, [onSwipeTop, translateX, translateY]);

  const performSwipeLeft = useCallback(() => {
    translateX.value = withSpring(-SCREEN_WIDTH * 1.5, {
      damping: 20,
      stiffness: 90,
    });
    translateY.value = withSpring(0, {
      damping: 20,
      stiffness: 90,
    });
    if (onSwipeLeft) {
      scheduleOnRN(onSwipeLeft);
    }
  }, [onSwipeLeft, translateX, translateY]);

  const performSwipeRight = useCallback(() => {
    translateX.value = withSpring(SCREEN_WIDTH * 1.5, {
      damping: 20,
      stiffness: 90,
    });
    translateY.value = withSpring(0, {
      damping: 20,
      stiffness: 90,
    });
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
    .minDistance(10)
    .onStart(() => {
      isGestureActive.value = true;
    })
    .onUpdate((event) => {
      // Clamp translation to prevent extreme values
      translateX.value = Math.max(
        -SCREEN_WIDTH * 1.5,
        Math.min(SCREEN_WIDTH * 1.5, event.translationX)
      );
      translateY.value = Math.max(
        -SCREEN_HEIGHT * 0.5,
        Math.min(200, event.translationY)
      );
    })
    .onEnd((event) => {
      isGestureActive.value = false;
      const shouldSwipeLeft = event.translationX < -SWIPE_THRESHOLD && Math.abs(event.translationY) < Math.abs(event.translationX);
      const shouldSwipeRight = event.translationX > SWIPE_THRESHOLD && Math.abs(event.translationY) < Math.abs(event.translationX);
      const shouldSwipeTop = event.translationY < SWIPE_UP_THRESHOLD && Math.abs(event.translationY) > Math.abs(event.translationX) * 0.5;

      if (shouldSwipeTop && onSwipeTop) {
        performSwipeTop();
      } else if (shouldSwipeLeft && onSwipeLeft) {
        performSwipeLeft();
      } else if (shouldSwipeRight && onSwipeRight) {
        performSwipeRight();
      } else {
        translateX.value = withSpring(0, {
          damping: 20,
          stiffness: 90,
        });
        translateY.value = withSpring(0, {
          damping: 20,
          stiffness: 90,
        });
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

    const scale = isActive
      ? interpolate(
          maxTranslation,
          [0, SWIPE_THRESHOLD],
          [1, 0.95],
          Extrapolation.CLAMP
        )
      : 0.95 - index * 0.05;

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
        { scale },
      ],
      opacity: isActive ? opacity : 1 - index * 0.1,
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
      [0.5, 1],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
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
      [1, 0.5],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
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
      [1, 0.5],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: card.color || cardBackground,
            borderColor: cardBorder,
            zIndex: 10 - index,
          },
          animatedCardStyle,
        ]}
      >
        <View style={styles.cardContent}>
          <Text style={[styles.cardTitle, { color: cardText }]}>{card.title}</Text>
          <Text style={[styles.cardDescription, { color: cardSubtext }]}>
            {card.description}
          </Text>
        </View>

        {/* Like Indicator */}
        <Animated.View
          style={[
            styles.indicator,
            styles.likeIndicator,
            { backgroundColor: likeIndicator, borderColor: likeText },
            animatedLikeStyle,
          ]}
        >
          <Text style={[styles.indicatorText, { color: likeText }]}>LIKE</Text>
        </Animated.View>

        {/* Dislike Indicator */}
        <Animated.View
          style={[
            styles.indicator,
            styles.dislikeIndicator,
            { backgroundColor: dislikeIndicator, borderColor: dislikeText },
            animatedDislikeStyle,
          ]}
        >
          <Text style={[styles.indicatorText, { color: dislikeText }]}>NOPE</Text>
        </Animated.View>

        {/* Super Like Indicator */}
        <Animated.View
          style={[
            styles.indicator,
            styles.superLikeIndicator,
            { backgroundColor: superLikeColor, borderColor: superLikeColor },
            animatedSuperLikeStyle,
          ]}
        >
          <Text style={[styles.indicatorText, { color: '#fff' }]}>⭐ SUPER</Text>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}));

SwipeableCard.displayName = 'SwipeableCard';

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH - 20,
    height: SCREEN_HEIGHT * 0.75,
    borderRadius: 28,
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 16,
    overflow: 'hidden',
  },
  cardContent: {
    flex: 1,
    padding: 32,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  cardDescription: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: 'center',
    fontWeight: '400',
  },
  indicator: {
    position: 'absolute',
    top: 50,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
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
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 2,
  },
});

