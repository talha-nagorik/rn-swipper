import { GradientBackground } from '@/components/gradient-background';
import { SwipeableCardStack } from '@/components/swipeable-card-stack';
import { sampleCards } from '@/types/card';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  const handleSwipeLeft = (card: typeof sampleCards[0]) => {
    console.log('Swiped left on:', card.title);
  };

  const handleSwipeRight = (card: typeof sampleCards[0]) => {
    console.log('Swiped right on:', card.title);
  };

  const handleEmpty = () => {
    console.log('All cards swiped!');
  };

  const handleSwipeTop = (card: typeof sampleCards[0]) => {
    console.log('Super liked:', card.title);
  };

  return (
    <GradientBackground style={styles.container}>
      <SwipeableCardStack
        cards={sampleCards}
        onSwipeLeft={handleSwipeLeft}
        onSwipeRight={handleSwipeRight}
        onSwipeTop={handleSwipeTop}
        onEmpty={handleEmpty}
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
