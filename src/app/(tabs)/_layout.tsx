import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { FontSizes, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function TabLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.text,
        tabBarLabelStyle: {
          fontSize: FontSizes.caption,
        },
        tabBarStyle: {
          backgroundColor: theme.backgroundElement,
          borderTopColor: theme.backgroundSelected,
          borderTopWidth: StyleSheet.hairlineWidth,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name="(recipes)"
        options={{
          title: 'Recipes',
          tabBarAccessibilityLabel: 'Recipes',
          tabBarLabelPosition: 'below-icon',
          tabBarLabel: ({ focused, color }) => (
            <View
              style={[
                styles.tabContent,
                focused && { backgroundColor: theme.backgroundSelected },
              ]}
            >
              <SymbolView
                name={{
                  ios: 'house',
                  android: 'home',
                  web: 'home',
                }}
                tintColor={color}
                size={20}
              />
              <Text style={[styles.tabLabel, { color }]}>Recipes</Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    minWidth: 42,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.lg,
  },
  tabLabel: {
    fontSize: FontSizes.caption,
    fontWeight: '500',
    lineHeight: 12,
  },
});
