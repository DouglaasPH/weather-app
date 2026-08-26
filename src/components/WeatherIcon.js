import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getWeatherVisual } from '../utils/weatherIcons';

export default function WeatherIcon({ conditionSlug, currently, size = 44 }) {
  const { emoji } = getWeatherVisual(conditionSlug, currently);
  return (
    <View style={styles.wrapper}>
      <Text style={{ fontSize: size, lineHeight: size * 1.15 }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
