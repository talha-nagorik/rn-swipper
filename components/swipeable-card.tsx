import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Card } from '@/types/card';
import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolate,
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const ROTATION_MAX = 15;

interface SwipeableCardProps {
  card: Card;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  index: number;
  isActive: boolean;
}

export const SwipeableCard: React.FC<SwipeableCardProps> = React.memo(({
  card,
  onSwipeLeft,
  onSwipeRight,
  index,
  isActive,
}) => {
  const colorScheme = useColorScheme() ?? 'light';
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const isGestureActive = useSharedValue(false);

  const cardBackground = useThemeColor(
    { light: Colors.light.cardBackground, dark: Colors.dark.cardBackground },
    'background'
  );
  const cardBorder = useThemeColor(
    { light: Colors.light.cardBorder, dark: Colors.dark.cardBorder },
    'background'
  );
  const cardText = useThemeColor(
    { light: Colors.light.cardText, dark: Colors.dark.cardText },
    'text'
  );
  const cardSubtext = useThemeColor(
    { light: Colors.light.cardSubtext, dark: Colors.dark.cardSubtext },
    'text'
  );
  const likeIndicator = colorScheme === 'light' ? Colors.light.likeIndicator : Colors.dark.likeIndicator;
  const dislikeIndicator = colorScheme === 'light' ? Colors.light.dislikeIndicator : Colors.dark.dislikeIndicator;
  const likeText = colorScheme === 'light' ? Colors.light.likeText : Colors.dark.likeText;
  const dislikeText = colorScheme === 'light' ? Colors.light.dislikeText : Colors.dark.dislikeText;

  const panGesture = Gesture.Pan()
    .enabled(isActive)
    .activeOffsetX([-10, 10])
    .failOffsetY([-5, 5])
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
        -200,
        Math.min(200, event.translationY)
      );
    })
    .onEnd((event) => {
      isGestureActive.value = false;
      const shouldSwipeLeft = event.translationX < -SWIPE_THRESHOLD;
      const shouldSwipeRight = event.translationX > SWIPE_THRESHOLD;

      if (shouldSwipeLeft && onSwipeLeft) {
        translateX.value = withSpring(-SCREEN_WIDTH * 1.5, {
          damping: 20,
          stiffness: 90,
        });
        translateY.value = withSpring(event.translationY, {
          damping: 20,
          stiffness: 90,
        });
        runOnJS(onSwipeLeft)();
      } else if (shouldSwipeRight && onSwipeRight) {
        translateX.value = withSpring(SCREEN_WIDTH * 1.5, {
          damping: 20,
          stiffness: 90,
        });
        translateY.value = withSpring(event.translationY, {
          damping: 20,
          stiffness: 90,
        });
        runOnJS(onSwipeRight)();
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
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      Math.abs(translateX.value),
      [0, SWIPE_THRESHOLD],
      [1, 0.7],
      Extrapolate.CLAMP
    );

    const scale = isActive
      ? interpolate(
          Math.abs(translateX.value),
          [0, SWIPE_THRESHOLD],
          [1, 0.95],
          Extrapolate.CLAMP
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
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0.5, 1],
      Extrapolate.CLAMP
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
      Extrapolate.CLAMP
    );

    const scale = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0.5],
      Extrapolate.CLAMP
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
      </Animated.View>
    </GestureDetector>
  );
});

SwipeableCard.displayName = 'SwipeableCard';

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH - 40,
    height: 500,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    overflow: 'hidden',
  },
  cardContent: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  cardDescription: {
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
  indicator: {
    position: 'absolute',
    top: 40,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 3,
  },
  likeIndicator: {
    right: 20,
  },
  dislikeIndicator: {
    left: 20,
  },
  indicatorText: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 2,
  },
});

