// Planned navigator tree:
// Root Stack
// ├── (tabs) Native Tabs
// │   ├── (recipes) Recipes Stack
// │   │   ├── index — Recipes (Labs 6/7)
// │   │   └── recipe/[id] — Recipe details (Labs 6/7)
// │   └── profile Profile Stack
// │       └── index — Profile
// ├── about — About (root Stack screen)
// ├── new-recipe — Add recipe (root Stack modal)
// ├── delete-recipe — Delete Recipe confirmation (root Stack modal)
// └── +not-found — Not Found (root fallback)

import { Link, Stack } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Spacing } from '@/constants/theme';
import { ThemeModeProvider } from '@/contexts/theme-mode-context';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

function RootStack() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="new-recipe"
        options={{ title: 'Add recipe', presentation: 'modal' }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: 'About',
          headerLeft: () => (
            <Link href="/" dismissTo asChild>
              <Pressable
                accessibilityLabel="Back to recipes"
                accessibilityRole="button"
                style={styles.backButton}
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
                <Text style={[styles.backLabel, { color: theme.primary }]}>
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

export default function RootLayout() {
  return (
    <ThemeModeProvider>
      <RootStack />
    </ThemeModeProvider>
  );
}

const styles = StyleSheet.create({
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingRight: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backLabel: {
    fontSize: 14,
  },
});