import { StyleSheet, Text, View } from 'react-native';

import { FontSizes, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ProfileScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Save your own recipes
      </Text>
      <Text style={[styles.description, { color: theme.textSecondary }]}>
        Sign in or create an account to keep your recipes together.
      </Text>
    </View>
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
  description: {
    fontSize: FontSizes.body,
    lineHeight: 24,
  },
});
