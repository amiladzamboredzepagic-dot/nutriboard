import { NativeTabs } from 'expo-router/native-tabs';

import { FontSizes } from '@/constants/theme';
import { RecipesProvider } from '@/contexts/recipes-context';
import { useTheme } from '@/hooks/use-theme';

export default function TabLayout() {
  const theme = useTheme();

  return (
    <RecipesProvider>
      <NativeTabs
        backgroundColor={theme.backgroundElement}
        tintColor={theme.primary}
        iconColor={{
          default: theme.textSecondary,
          selected: theme.primary,
        }}
        indicatorColor={theme.backgroundSelected}
        rippleColor={theme.backgroundSelected}
        labelStyle={{
          default: {
            color: theme.textSecondary,
            fontSize: FontSizes.caption,
          },
          selected: {
            color: theme.primary,
            fontSize: FontSizes.caption,
            fontWeight: '600',
          },
        }}
      >
        <NativeTabs.Trigger name="(recipes)">
          <NativeTabs.Trigger.Label>Recipes</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf="house"
            md="home"
          />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="profile">
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon
            sf="person.crop.circle"
            md="person"
          />
        </NativeTabs.Trigger>
      </NativeTabs>
    </RecipesProvider>
  );
}
