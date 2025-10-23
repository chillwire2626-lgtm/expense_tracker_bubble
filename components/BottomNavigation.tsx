import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  Animated,
} from 'react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';

const { width } = Dimensions.get('window');

interface BottomNavigationProps {
  activeTab: 'Home' | 'Analytics' | 'Settings';
  onTabPress: (tab: 'Home' | 'Analytics' | 'Settings') => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab,
  onTabPress,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Animation values for each tab
  const homeScale = useRef(new Animated.Value(1)).current;
  const homeTranslateY = useRef(new Animated.Value(0)).current;
  const analyticsScale = useRef(new Animated.Value(1)).current;
  const analyticsTranslateY = useRef(new Animated.Value(0)).current;
  const settingsScale = useRef(new Animated.Value(1)).current;
  const settingsTranslateY = useRef(new Animated.Value(0)).current;

  const tabs = [
    {
      id: 'Home' as const,
      emoji: '🏠',
      label: 'Home',
      activeColor: '#FF6B35',
      inactiveColor: '#9CA3AF',
      scale: homeScale,
      translateY: homeTranslateY,
    },
    {
      id: 'Analytics' as const,
      emoji: '📊',
      label: 'Analytics',
      activeColor: '#4A90E2',
      inactiveColor: '#9CA3AF',
      scale: analyticsScale,
      translateY: analyticsTranslateY,
    },
    {
      id: 'Settings' as const,
      emoji: '⚙️',
      label: 'Settings',
      activeColor: '#9B59B6',
      inactiveColor: '#9CA3AF',
      scale: settingsScale,
      translateY: settingsTranslateY,
    },
  ];

  // Animate tab when it becomes active
  useEffect(() => {
    tabs.forEach((tab) => {
      const isActive = activeTab === tab.id;
      
      Animated.parallel([
        Animated.spring(tab.scale, {
          toValue: isActive ? 1.3 : 1,
          useNativeDriver: true,
          tension: 300,
          friction: 10,
        }),
        Animated.spring(tab.translateY, {
          toValue: isActive ? -8 : 0,
          useNativeDriver: true,
          tension: 300,
          friction: 10,
        }),
      ]).start();
    });
  }, [activeTab]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
          borderTopColor: isDark ? colors.dark.border : colors.light.border,
        },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const textColor = isActive ? tab.activeColor : tab.inactiveColor;

        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabPress(tab.id)}
            activeOpacity={0.7}
          >
            <Animated.View 
              style={[
                styles.iconContainer, 
                isActive && styles.activeIconContainer,
                {
                  transform: [
                    { scale: tab.scale },
                    { translateY: tab.translateY }
                  ]
                }
              ]}
            >
              <Text style={styles.emojiIcon}>{tab.emoji}</Text>
            </Animated.View>
            <Text style={[styles.label, { color: textColor }]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'ios' ? 20 : 16,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    backgroundColor: 'transparent',
  },
  activeIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  emojiIcon: {
    fontSize: 28,
    textAlign: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    textAlign: 'center',
  },
});

export default BottomNavigation;
