import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

function Stat({ icon, label }) {
  return (
    <View style={styles.stat}>
      {icon}
      <Text style={styles.statText}>{label}</Text>
    </View>
  );
}

export default function StatsRow({ cloudiness, humidity, windSpeedy }) {
  return (
    <View style={styles.container}>
      <Stat
        icon={<MaterialCommunityIcons name="weather-cloudy" size={16} color={colors.white} />}
        label={`${cloudiness ?? 0}%`}
      />
      <View style={styles.divider} />
      <Stat
        icon={<Ionicons name="arrow-down" size={15} color={colors.white} />}
        label={`${humidity ?? 0}%`}
      />
      <View style={styles.divider} />
      <Stat
        icon={<MaterialCommunityIcons name="weather-windy" size={16} color={colors.white} />}
        label={windSpeedy ?? '--'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.pillBackground,
    borderRadius: radius.pill,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
});
