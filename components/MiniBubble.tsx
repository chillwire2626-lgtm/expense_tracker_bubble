import React from 'react';
import { View, StyleSheet, Text, ViewStyle } from 'react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';
import { formatCurrency } from '../lib/utils';
import { Entry } from '../types';

interface MiniBubbleProps {
  entry: Entry;
  style?: ViewStyle;
}

const MiniBubble: React.FC<MiniBubbleProps> = ({ entry, style }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const bubbleStyle = [
    styles.bubble,
    {
      backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
      borderColor: isDark ? colors.dark.border : colors.light.border,
    },
    style,
  ];

  return (
    <View style={bubbleStyle}>
      <Text style={[styles.name, { color: isDark ? colors.dark.text : colors.light.text }]} numberOfLines={1}>
        {entry.name}
      </Text>
      <Text style={[styles.amount, { color: isDark ? colors.dark.primary : colors.light.primary }]}>
        {formatCurrency(entry.amount, entry.currency)}
      </Text>
      <Text style={[styles.category, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
        {entry.category}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    width: 120,
    height: 100,
    borderRadius: 12,
    padding: 12,
    margin: 6,
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    opacity: 0.7,
  },
});

export default MiniBubble;
