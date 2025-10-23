import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, Text } from 'react-native';
import { Plus } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';

interface FABProps {
  onPress: () => void;
  style?: ViewStyle;
  size?: number;
}

const FAB: React.FC<FABProps> = ({ onPress, style, size = 56 }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const fabStyle = [
    styles.fab,
    {
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: isDark ? colors.dark.primary : colors.light.primary,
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
    <TouchableOpacity style={fabStyle} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.emoji}>✈️</Text>
      <Plus size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  emoji: {
    position: 'absolute',
    top: -8,
    right: -8,
    fontSize: 16,
    backgroundColor: '#FF6B6B',
    borderRadius: 10,
    width: 20,
    height: 20,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default FAB;
