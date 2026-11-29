import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { FontSizes, Radius, Spacing } from "@/constants/theme";
import { FilterChip } from "@/components/FilterChip";
import { RecipeStats } from "@/components/RecipeStats";
import { ThemeModeSwitch } from "@/components/ThemeModeSwitch";
import { useTheme } from "@/hooks/use-theme";
import type { RecipeFilter, RecipeSortOrder } from "@/types";

type RecipeListHeaderProps = {
  recipeCount: number;
  totalPrepMinutes: number;
  maxServings: number;
  selectedFilter: RecipeFilter;
  onFilterChange: (filter: RecipeFilter) => void;
  selectedSort: RecipeSortOrder;
  onSortChange: (order: RecipeSortOrder) => void;
};

const FILTERS: { label: string; value: RecipeFilter }[] = [
  { label: "All", value: "all" },
  { label: "Breakfast", value: "Breakfast" },
  { label: "Lunch", value: "Lunch" },
  { label: "Dinner", value: "Dinner" },
  { label: "Snack", value: "Snack" },
];

const SORT_ORDERS: { label: string; value: RecipeSortOrder }[] = [
  { label: "Newest", value: "newest" },
  { label: "Longest", value: "longest" },
];

export function RecipeListHeader({
  recipeCount,
  totalPrepMinutes,
  maxServings,
  selectedFilter,
  onFilterChange,
  selectedSort,
  onSortChange,
}: RecipeListHeaderProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ThemeModeSwitch />
      <RecipeStats
        recipeCount={recipeCount}
        totalPrepMinutes={totalPrepMinutes}
        maxServings={maxServings}
      />
      <View style={styles.filterRow}>
        {FILTERS.map(({ label, value }) => (
          <FilterChip
            key={value}
            label={label}
            selected={selectedFilter === value}
            onPress={() => onFilterChange(value)}
          />
        ))}
        {SORT_ORDERS.map(({ label, value }) => (
          <FilterChip
            key={value}
            label={label}
            selected={selectedSort === value}
            onPress={() => onSortChange(value)}
          />
        ))}
      </View>
      <Link href="/new-recipe" asChild>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add recipe"
          style={StyleSheet.flatten([
            styles.addButton,
            { backgroundColor: theme.backgroundSelected, borderColor: theme.primary },
          ])}
        >
          <View style={[styles.addIcon, { backgroundColor: theme.primary }]}>
            <Text style={[styles.addIconText, { color: theme.background }]}>+</Text>
          </View>
          <Text style={[styles.addLabel, { color: theme.primary }]}>Add recipe</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    minHeight: 48,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderRadius: Radius.md,
  },
  addIcon: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.pill,
  },
  addIconText: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 22,
  },
  addLabel: {
    fontSize: FontSizes.body,
    fontWeight: "700",
  },
});
