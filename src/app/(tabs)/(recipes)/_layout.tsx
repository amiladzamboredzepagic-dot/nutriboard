import { Link, Stack } from 'expo-router';

import { useTheme } from '@/hooks/use-theme';

export default function RecipesLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.background,
        },
        headerLargeStyle: {
          backgroundColor: theme.background,
        },
        headerTitleStyle: {
          fontWeight: 'bold',
          color: theme.text,
        },
        headerLargeTitleStyle: {
          color: theme.text,
        },
        headerTintColor: theme.text,
        headerShadowVisible: false,
        headerLargeTitleShadowVisible: false,
        contentStyle: { backgroundColor: theme.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'My NutriBoard Recipes',
          headerLargeTitle: true,
          headerRight: () => (
            <Link
              href="/about"
              style={{ color: theme.primary, fontSize: 16 }}
            >
              About
            </Link>
          ),
        }}
      />
    </Stack>
  );
}
