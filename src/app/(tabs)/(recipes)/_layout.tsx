import { Link, Stack } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text } from 'react-native';

import { FontSizes, Spacing } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  anchor: 'index',
  initialRouteName: 'index',
};

export default function RecipesLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'My NutriBoard Recipes',
          headerLargeTitle: false,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            color: theme.primary,
            fontSize: FontSizes.title,
            fontWeight: '400',
          },
          headerLeft: () => (
            <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
              About
            </Link>
          ),
          headerRight: () => (
            <Link href="/new-recipe" style={{ color: theme.primary, fontSize: 16 }}>
              Add
            </Link>
          ),
        }}
      />
      <Stack.Screen
        name="recipe/[id]"
        options={{
          title: '',
          headerTintColor: theme.primary,
          headerLeft: () => (
            <Link href="/(tabs)/(recipes)" dismissTo asChild>
              <Pressable
                accessibilityLabel="Back to recipes"
                accessibilityRole="button"
                style={styles.headerBack}
              >
                <SymbolView
                  name={{
                    ios: 'arrow.left',
                    android: 'arrow_back',
                    web: 'arrow_back',
                  }}
                  tintColor={theme.primary}
                  size={20}
                />
                <Text
                  style={[styles.headerBackLabel, { color: theme.primary }]}
                >
                  Recipes
                </Text>
              </Pressable>
            </Link>
          ),
        }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  headerBack: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingRight: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerBackLabel: {
    fontSize: FontSizes.body,
  },
});
