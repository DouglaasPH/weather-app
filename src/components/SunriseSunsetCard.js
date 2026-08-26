import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../constants/theme';
import { formatClockTime } from '../utils/formatters';

function SunEntry({ emoji, label, time }) {
  return (
    <View style={styles.entry}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.time}>{formatClockTime(time)}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function SunriseSunsetCard({ sunrise, sunset }) {
  return (
    <View style={styles.card}>
      <Text style={typography.sectionTitle}>Nascer e pôr do sol</Text>

      <View style={styles.row}>
        <SunEntry emoji="🌅" label="Nascer do sol" time={sunrise} />
        <View style={styles.divider} />
        <SunEntry emoji="🌇" label="Pôr do sol" time={sunset} />
      </View>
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
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: spacing.md,
  },
  entry: {
    alignItems: 'center',
    flex: 1,
  },
  emoji: {
    fontSize: 34,
    marginBottom: spacing.xs,
  },
  time: {
    color: colors.white,
    fontSize: 17,
    fontWeight: '700',
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
});
