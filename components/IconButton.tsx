import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, Text, TextStyle } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';

interface IconButtonProps {
  icon: LucideIcon;
  onPress: () => void;
  title?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: number;
  color?: string;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onPress,
  title,
  style,
  textStyle,
  size = 24,
  color,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const iconColor = color || (isDark ? colors.dark.text : colors.light.text);
  const textColor = isDark ? colors.dark.text : colors.light.text;

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Icon size={size} color={iconColor} />
      {title && (
        <Text style={[styles.text, { color: textColor }, textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
  },
  text: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
  },
});

export default IconButton;
