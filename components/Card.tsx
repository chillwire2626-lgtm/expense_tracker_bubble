import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevation?: number;
}

const Card: React.FC<CardProps> = ({ children, style, elevation = 2 }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const cardStyle = [
    styles.card,
    {
      backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
      shadowColor: isDark ? '#000' : '#000',
      shadowOffset: {
        width: 0,
        height: elevation,
      },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: elevation * 2,
      elevation: elevation,
    },
    style,
  ];

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 8,
  },
});

export default Card;
