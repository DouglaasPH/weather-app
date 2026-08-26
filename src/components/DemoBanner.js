import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

export default function DemoBanner() {
  return (
    <View style={styles.container}>
      <Ionicons name="information-circle-outline" size={16} color={colors.white} />
      <Text style={styles.text}>
        Exibindo dados de demonstração — configure sua chave da HG Brasil em
        src/config/apiKey.js
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: radius.sm,
    marginHorizontal: spacing.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  text: {
    flex: 1,
    color: colors.white,
    fontSize: 11,
    lineHeight: 15,
  },
});
