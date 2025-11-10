import { SWIPE_COMPLETION_DELAY } from '@/constants/swipe';
import { Card } from '@/types/card';
import { useCallback, useRef, useState } from 'react';

interface UseSwipeableStackProps {
  initialCards: Card[];
  onSwipeLeft?: (card: Card) => void;
  onSwipeRight?: (card: Card) => void;
  onSwipeTop?: (card: Card) => void;
  onEmpty?: () => void;
}

interface UseSwipeableStackReturn {
  cards: Card[];
  isProcessing: boolean;
  handleSwipeLeft: () => void;
  handleSwipeRight: () => void;
  handleSwipeTop: () => void;
  handleReset: () => void;
}

/**
 * Manages card stack state and swipe handling logic
 */
export function useSwipeableStack({
  initialCards,
  onSwipeLeft,
  onSwipeRight,
  onSwipeTop,
  onEmpty,
}: UseSwipeableStackProps): UseSwipeableStackReturn {
  const [cards, setCards] = useState<Card[]>(initialCards || []);
  const [isProcessing, setIsProcessing] = useState(false);
  // Use ref for synchronous checks, state for triggering re-renders
  const isProcessingRef = useRef(false);

  const processSwipe = useCallback(
    (
      swipedCard: Card,
      remainingCards: Card[],
      callback?: (card: Card) => void
    ) => {
      if (isProcessingRef.current || cards.length === 0) return;

      isProcessingRef.current = true;
      setIsProcessing(true);

      setTimeout(() => {
        setCards(remainingCards);
        callback?.(swipedCard);
        if (remainingCards.length === 0 && onEmpty) {
          onEmpty();
        }
        isProcessingRef.current = false;
        setIsProcessing(false);
      }, SWIPE_COMPLETION_DELAY);
    },
    [cards.length, onEmpty]
  );

  const handleSwipeLeft = useCallback(() => {
    if (isProcessingRef.current || cards.length === 0) return;

    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    processSwipe(swipedCard, remainingCards, onSwipeLeft);
  }, [cards, onSwipeLeft, processSwipe]);

  const handleSwipeRight = useCallback(() => {
    if (isProcessingRef.current || cards.length === 0) return;

    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    processSwipe(swipedCard, remainingCards, onSwipeRight);
  }, [cards, onSwipeRight, processSwipe]);

  const handleSwipeTop = useCallback(() => {
    if (isProcessingRef.current || cards.length === 0) return;

    const swipedCard = cards[0];
    const remainingCards = cards.slice(1);
    processSwipe(swipedCard, remainingCards, onSwipeTop);
  }, [cards, onSwipeTop, processSwipe]);

  const handleReset = useCallback(() => {
    if (isProcessingRef.current) return;
    setCards(initialCards);
  }, [initialCards]);

  return {
    cards,
    isProcessing,
    handleSwipeLeft,
    handleSwipeRight,
    handleSwipeTop,
    handleReset,
  };
}

