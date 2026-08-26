import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';
import { formatWeekdayFull } from '../utils/formatters';
import WeatherIcon from './WeatherIcon';

export default function DailyForecastItem({ weekday, max, min, conditionSlug, isLast }) {
  return (
    <View style={[styles.row, !isLast && styles.divider]}>
      <Text style={styles.weekday}>{formatWeekdayFull(weekday)}</Text>
      <View style={styles.right}>
        <WeatherIcon conditionSlug={conditionSlug} size={20} />
        <Text style={styles.temps}>
          {Math.round(max)}°  {Math.round(min)}°
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  weekday: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '500',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  temps: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
});
