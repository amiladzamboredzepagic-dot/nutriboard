import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { getRecipe } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import EmptyState from '@/components/EmptyState';
import { RecipeDetails } from '@/components/RecipeDetails';

export default function RecipeDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const router = useRouter();
  const recipe = getRecipe(id);
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/(tabs)/(recipes)');
  };

  return (
    recipe ? (
      <RecipeDetails recipe={recipe} onBack={handleBack} />
    ) : (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <EmptyState
          title="Recipe not found"
          message="This recipe may not exist or is no longer available."
        />
      </View>
    )
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
});
