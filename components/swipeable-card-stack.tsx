import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Card } from '@/types/card';
import React, { useCallback, useRef, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SwipeableCard } from './swipeable-card';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MAX_VISIBLE_CARDS = 3;

interface SwipeableCardStackProps {
  cards: Card[];
  onSwipeLeft?: (card: Card) => void;
  onSwipeRight?: (card: Card) => void;
  onEmpty?: () => void;
}

export const SwipeableCardStack: React.FC<SwipeableCardStackProps> = React.memo(({
  cards: initialCards,
  onSwipeLeft,
  onSwipeRight,
  onEmpty,
}) => {
  const [cards, setCards] = useState<Card[]>(initialCards || []);
  const [swipedCards, setSwipedCards] = useState<Card[]>([]);
  const isProcessingSwipe = useRef(false);

  const colorScheme = useColorScheme() ?? 'light';
  const cardBackground = useThemeColor(
    { light: Colors.light.cardBackground, dark: Colors.dark.cardBackground },
    'background'
  );
  const cardText = useThemeColor(
    { light: Colors.light.cardText, dark: Colors.dark.cardText },
    'text'
  );
  const likeButtonColor = colorScheme === 'light' ? Colors.light.likeIndicator : Colors.dark.likeIndicator;
  const dislikeButtonColor = colorScheme === 'light' ? Colors.light.dislikeIndicator : Colors.dark.dislikeIndicator;

  const handleSwipeLeft = useCallback(() => {
    if (isProcessingSwipe.current || cards.length === 0) return;
    
    isProcessingSwipe.current = true;
    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    
    setSwipedCards((prev) => [...prev, swipedCard]);
    
    setTimeout(() => {
      setCards(remainingCards);
      if (onSwipeLeft) {
        onSwipeLeft(swipedCard);
      }
      if (remainingCards.length === 0 && onEmpty) {
        onEmpty();
      }
      isProcessingSwipe.current = false;
    }, 300);
  }, [cards, onSwipeLeft, onEmpty]);

  const handleSwipeRight = useCallback(() => {
    if (isProcessingSwipe.current || cards.length === 0) return;
    
    isProcessingSwipe.current = true;
    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    
    setSwipedCards((prev) => [...prev, swipedCard]);
    
    setTimeout(() => {
      setCards(remainingCards);
      if (onSwipeRight) {
        onSwipeRight(swipedCard);
      }
      if (remainingCards.length === 0 && onEmpty) {
        onEmpty();
      }
      isProcessingSwipe.current = false;
    }, 300);
  }, [cards, onSwipeRight, onEmpty]);

  const handleUndo = useCallback(() => {
    if (swipedCards.length === 0 || isProcessingSwipe.current) return;
    
    const lastSwipedCard = swipedCards[swipedCards.length - 1];
    setSwipedCards((prev) => prev.slice(0, -1));
    setCards((prev) => [lastSwipedCard, ...prev]);
  }, [swipedCards]);

  const handleReset = useCallback(() => {
    if (isProcessingSwipe.current) return;
    setCards(initialCards);
    setSwipedCards([]);
  }, [initialCards]);

  const visibleCards = React.useMemo(
    () => cards.slice(0, MAX_VISIBLE_CARDS),
    [cards]
  );

  if (!initialCards || initialCards.length === 0) {
    return (
      <View style={styles.container}>
        <ThemedView style={styles.emptyContainer}>
          <ThemedText type="title" style={styles.emptyTitle}>
            No cards available
          </ThemedText>
          <ThemedText style={styles.emptyText}>
            Please provide cards to display.
          </ThemedText>
        </ThemedView>
      </View>
    );
  }

  if (cards.length === 0) {
    return (
      <View style={styles.container}>
        <ThemedView style={styles.emptyContainer}>
          <ThemedText type="title" style={styles.emptyTitle}>
            All done!
          </ThemedText>
          <ThemedText style={styles.emptyText}>
            You&apos;ve swiped through all the cards.
          </ThemedText>
          {swipedCards.length > 0 && (
            <TouchableOpacity
              style={[styles.resetButton, { backgroundColor: cardBackground }]}
              onPress={handleReset}
            >
              <Text style={[styles.resetButtonText, { color: cardText }]}>
                Start Over
              </Text>
            </TouchableOpacity>
          )}
        </ThemedView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        {visibleCards.map((card, index) => (
          <SwipeableCard
            key={card.id}
            card={card}
            index={index}
            isActive={index === 0}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
          />
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: dislikeButtonColor }]}
          onPress={handleSwipeLeft}
          disabled={isProcessingSwipe.current || cards.length === 0}
        >
          <Text style={styles.actionButtonText}>✕</Text>
        </TouchableOpacity>

        {swipedCards.length > 0 && (
          <TouchableOpacity
            style={[styles.actionButton, styles.undoButton]}
            onPress={handleUndo}
            disabled={isProcessingSwipe.current}
          >
            <Text style={styles.actionButtonText}>↶</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: likeButtonColor }]}
          onPress={handleSwipeRight}
          disabled={isProcessingSwipe.current || cards.length === 0}
        >
          <Text style={styles.actionButtonText}>♥</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

SwipeableCardStack.displayName = 'SwipeableCardStack';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  cardContainer: {
    width: SCREEN_WIDTH,
    height: 500,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.7,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 40,
    paddingBottom: 40,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  undoButton: {
    backgroundColor: '#D3D3D3',
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  actionButtonText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '600',
  },
  resetButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 24,
    marginTop: 20,
    borderWidth: 1,
    borderColor: Colors.light.cardBorder,
  },
  resetButtonText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

