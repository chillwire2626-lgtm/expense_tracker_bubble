import React from 'react';
import { View, Text, StyleSheet, StatusBar, Platform } from 'react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';

interface AppHeaderProps {
  title?: string;
  showAppName?: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({ 
  title = "Expense Bubble", 
  showAppName = true 
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#2E7D32" 
        translucent={false}
      />
      <View style={[styles.header, { backgroundColor: '#2E7D32' }]}>
        <View style={styles.headerContent}>
          <Text style={styles.appName}>
            {showAppName ? `${title} 💵💰` : ''}
          </Text>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 24,
    paddingBottom: 16,
    paddingHorizontal: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'left',
    letterSpacing: 0.5,
  },
});

export default AppHeader;
