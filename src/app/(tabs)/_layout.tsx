import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';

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
          fontWeight: '500',
          marginTop: Spacing.xs,
        },
        tabBarIconStyle: {
          width: 46,
          height: 30,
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
          tabBarIcon: ({ focused, color }) => (
            <View
              style={[
                styles.iconHighlight,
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
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconHighlight: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 42,
    height: 28,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg,
  },
});
