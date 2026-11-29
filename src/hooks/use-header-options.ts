import { useTheme } from '@/hooks/use-theme';

export function useHeaderOptions() {
  const theme = useTheme();

  return {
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
  } as const;
}
