import { SwipeableCardStack } from '@/components/swipeable-card-stack';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { sampleCards } from '@/types/card';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const backgroundColor = useThemeColor(
    { light: Colors.light.background, dark: Colors.dark.background },
    'background'
  );

  const handleSwipeLeft = (card: typeof sampleCards[0]) => {
    console.log('Swiped left on:', card.title);
  };

  const handleSwipeRight = (card: typeof sampleCards[0]) => {
    console.log('Swiped right on:', card.title);
  };

  const handleEmpty = () => {
    console.log('All cards swiped!');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'bottom']}>
      <ThemedView style={styles.content}>
        <SwipeableCardStack
          cards={sampleCards}
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          onEmpty={handleEmpty}
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
