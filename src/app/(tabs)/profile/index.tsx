import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { RecipeListFeedback } from '@/components/RecipeListFeedback';
import { RecipeStats } from '@/components/RecipeStats';
import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { useRecipes } from '@/contexts/recipes-context';
import { useTheme } from '@/hooks/use-theme';
import { getRecipeSummary, sortRecipes } from '@/utils/recipes';

export default function ProfileScreen() {
  const theme = useTheme();
  const { recipes, status, retry } = useRecipes();
  const summary = getRecipeSummary(recipes);
  const longest = sortRecipes(recipes, 'longest')[0];

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.container}
    >
      {status !== 'ready' || !longest ? (
        <RecipeListFeedback
          status={status === 'ready' ? 'empty' : status}
          filter="all"
          onRetry={retry}
        />
      ) : (
        <>
          <Text style={[styles.title, { color: theme.text }]}>Your recipe overview</Text>
          <RecipeStats {...summary} />
          <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
            <Text style={[styles.heading, { color: theme.text }]}>Longest preparation</Text>
            <Text style={[styles.recipeTitle, { color: theme.text }]}>{longest.title}</Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
              {longest.prepTimeMinutes} min · {longest.servings} {longest.servings === 1 ? 'serving' : 'servings'}
            </Text>
            <Link
              href={{ pathname: '/(tabs)/(recipes)/recipe/[id]', params: { id: longest.id } }}
              withAnchor
              style={[styles.link, { color: theme.primary }]}
            >
              Open recipe
            </Link>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: '700',
  },
  card: {
    gap: Spacing.md,
    marginTop: Spacing.md,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
  },
  heading: {
    fontSize: FontSizes.body,
    fontWeight: '600',
  },
  recipeTitle: {
    fontSize: FontSizes.title,
    fontWeight: '700',
  },
  description: {
    fontSize: FontSizes.body,
    lineHeight: 24,
  },
  link: {
    fontSize: FontSizes.body,
    fontWeight: '600',
    paddingVertical: Spacing.md,
  },
});
