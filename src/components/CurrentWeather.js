import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../constants/theme';
import WeatherIcon from './WeatherIcon';

export default function CurrentWeather({ temp, max, min, description, conditionSlug, currently }) {
  return (
    <View style={styles.container}>
      <WeatherIcon conditionSlug={conditionSlug} currently={currently} size={110} />
      <Text style={styles.temp}>{Math.round(temp)}°</Text>
      <Text style={styles.description}>{description || 'Precipitations'}</Text>
      <Text style={styles.minMax}>
        Max.: {Math.round(max)}°  Min.: {Math.round(min)}°
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  temp: {
    fontSize: 64,
    fontWeight: '700',
    color: colors.white,
    marginTop: spacing.xs,
  },
  description: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 2,
  },
  minMax: {
    fontSize: 13,
    color: colors.textTertiary,
    marginTop: 2,
  },
});
