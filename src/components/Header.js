import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, spacing } from '../constants/theme';

export default function Header({ cityLabel, onPressCity, onPressNotifications, hasNotification = true }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.cityButton} onPress={onPressCity} activeOpacity={0.7}>
        <Ionicons name="location-sharp" size={18} color={colors.white} />
        <Text style={styles.cityText} numberOfLines={1}>
          {cityLabel}
        </Text>
        <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.bellButton} onPress={onPressNotifications} activeOpacity={0.7}>
        <Ionicons name="notifications-outline" size={20} color={colors.white} />
        {hasNotification && <View style={styles.badge} />}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  cityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  cityText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 2,
  },
  bellButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  badge: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
});
