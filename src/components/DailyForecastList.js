import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../constants/theme';
import DailyForecastItem from './DailyForecastItem';

export default function DailyForecastList({ days }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={typography.sectionTitle}>Next Forecast</Text>
        <Ionicons name="calendar-outline" size={18} color={colors.textSecondary} />
      </View>
      {days.map((day, index) => (
        <DailyForecastItem key={day.date} {...day} isLast={index === days.length - 1} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderColor: colors.cardBorder,
    borderWidth: 1,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
});
