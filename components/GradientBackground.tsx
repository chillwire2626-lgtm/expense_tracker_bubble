import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';

interface GradientBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: { start: string; end: string };
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  style,
  gradient,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const defaultGradient = isDark
    ? { start: '#1C1C1E', end: '#2C2C2E' }
    : { start: '#F8F9FA', end: '#E9ECEF' };

  const gradientColors = gradient
    ? [gradient.start, gradient.end]
    : [defaultGradient.start, defaultGradient.end];

  return (
    <LinearGradient
      colors={gradientColors}
      style={[styles.container, style]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default GradientBackground;
