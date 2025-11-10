import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Card } from '@/types/card';
import React, { useCallback, useRef, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SwipeableCard, SwipeableCardRef } from './swipeable-card';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MAX_VISIBLE_CARDS = 3;

interface SwipeableCardStackProps {
  cards: Card[];
  onSwipeLeft?: (card: Card) => void;
  onSwipeRight?: (card: Card) => void;
  onSwipeTop?: (card: Card) => void;
  onEmpty?: () => void;
}

export const SwipeableCardStack: React.FC<SwipeableCardStackProps> = React.memo(({
  cards: initialCards,
  onSwipeLeft,
  onSwipeRight,
  onSwipeTop,
  onEmpty,
}) => {
  const [cards, setCards] = useState<Card[]>(initialCards || []);
  const isProcessingSwipe = useRef(false);
  const cardRefs = useRef<Map<string, SwipeableCardRef>>(new Map());

  const colorScheme = useColorScheme() ?? 'light';
  const cardBackground = Colors[colorScheme].cardBackground;
  const cardText = Colors[colorScheme].cardText;
  const likeButtonColor = colorScheme === 'light' ? Colors.light.likeIndicator : Colors.dark.likeIndicator;
  const dislikeButtonColor = colorScheme === 'light' ? Colors.light.dislikeIndicator : Colors.dark.dislikeIndicator;
  const superLikeButtonColor = '#4A90E2'; // Blue for super like

  const handleSwipeLeft = useCallback(() => {
    if (isProcessingSwipe.current || cards.length === 0) return;
    
    isProcessingSwipe.current = true;
    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    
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

  const handleSwipeTop = useCallback(() => {
    if (isProcessingSwipe.current || cards.length === 0) return;
    
    isProcessingSwipe.current = true;
    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    
    setTimeout(() => {
      setCards(remainingCards);
      if (onSwipeTop) {
        onSwipeTop(swipedCard);
      }
      if (remainingCards.length === 0 && onEmpty) {
        onEmpty();
      }
      isProcessingSwipe.current = false;
    }, 300);
  }, [cards, onSwipeTop, onEmpty]);

  const handleReset = useCallback(() => {
    if (isProcessingSwipe.current) return;
    setCards(initialCards);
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
          <TouchableOpacity
            style={[styles.resetButton, { backgroundColor: cardBackground }]}
            onPress={handleReset}
          >
            <Text style={[styles.resetButtonText, { color: cardText }]}>
              Start Over
            </Text>
          </TouchableOpacity>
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
            ref={(ref) => {
              if (ref) {
                cardRefs.current.set(card.id, ref);
              } else {
                cardRefs.current.delete(card.id);
              }
            }}
            card={card}
            index={index}
            isActive={index === 0}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
            onSwipeTop={handleSwipeTop}
          />
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: dislikeButtonColor }]}
          onPress={() => {
            if (cards.length > 0 && !isProcessingSwipe.current) {
              const activeCardRef = cardRefs.current.get(cards[0].id);
              activeCardRef?.swipeLeft();
            }
          }}
          disabled={isProcessingSwipe.current || cards.length === 0}
        >
          <Text style={styles.actionButtonText}>✕</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: superLikeButtonColor }]}
          onPress={() => {
            if (cards.length > 0 && !isProcessingSwipe.current) {
              const activeCardRef = cardRefs.current.get(cards[0].id);
              activeCardRef?.swipeTop();
            }
          }}
          disabled={isProcessingSwipe.current || cards.length === 0}
        >
          <Text style={styles.actionButtonText}>⭐</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: likeButtonColor }]}
          onPress={() => {
            if (cards.length > 0 && !isProcessingSwipe.current) {
              const activeCardRef = cardRefs.current.get(cards[0].id);
              activeCardRef?.swipeRight();
            }
          }}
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
  },
  cardContainer: {
    width: SCREEN_WIDTH,
    flex: 1,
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
    gap: 24,
    marginTop: 32,
    paddingBottom: 32,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  actionButtonText: {
    fontSize: 30,
    color: '#fff',
    fontWeight: '700',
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

