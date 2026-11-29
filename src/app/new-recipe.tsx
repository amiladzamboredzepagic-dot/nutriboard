import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NewRecipeScreen() {
  const router = useRouter();
  const theme = useTheme();

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/(recipes)');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen
        options={{
          headerTitleAlign: 'center',
          headerTitleStyle: {
            color: theme.primary,
            fontSize: FontSizes.title,
            fontWeight: '400',
          },
          headerLeft: () => (
            <Pressable
              accessibilityRole="button"
              onPress={close}
              hitSlop={8}
              style={styles.cancelButton}
            >
              <Text style={[styles.cancel, { color: theme.primary }]}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <Text style={[styles.description, { color: theme.textSecondary }]}>
        The recipe form will be available soon.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={close}
        style={[styles.doneButton, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.doneLabel, { color: theme.background }]}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: Spacing.lg,
    padding: Spacing.xl,
  },
  cancelButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
  },
  cancel: {
    fontSize: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  doneButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.lg,
  },
  doneLabel: {
    fontSize: FontSizes.body,
    fontWeight: '700',
  },
});
