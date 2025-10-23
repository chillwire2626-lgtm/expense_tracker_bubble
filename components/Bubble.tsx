import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, Text, TextStyle } from 'react-native';
import { useColorScheme } from 'react-native';
import { colors, getGradientByIndex } from '../lib/colors';
import { formatCurrency } from '../lib/utils';
import { Trip, Currency } from '../types';
import LinearGradient from 'react-native-linear-gradient';

interface BubbleProps {
  trip: Trip;
  index: number;
  onPress: () => void;
  style?: ViewStyle;
}

const Bubble: React.FC<BubbleProps> = ({ trip, index, onPress, style }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const total = trip.entries.reduce((sum, entry) => sum + entry.amount, 0);
  const currency = trip.entries[0]?.currency || 'USD';
  const gradient = getGradientByIndex(index);

  const bubbleStyle = [
    styles.bubble,
    {
      shadowColor: isDark ? '#000' : '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: isDark ? 0.3 : 0.2,
      shadowRadius: 8,
      elevation: 8,
    },
    style,
  ];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={[gradient.start, gradient.end]}
        style={bubbleStyle}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.tripName} numberOfLines={2}>
          {trip.name}
        </Text>
        <Text style={styles.total}>
          {formatCurrency(total, currency as Currency)}
        </Text>
        <Text style={styles.entryCount}>
          {trip.entries.length} {trip.entries.length === 1 ? 'entry' : 'entries'}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  bubble: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    margin: 8,
  },
  tripName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 8,
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34495E',
    textAlign: 'center',
    marginBottom: 4,
  },
  entryCount: {
    fontSize: 12,
    color: '#5D6D7E',
    opacity: 0.8,
    textAlign: 'center',
  },
});

export default Bubble;
