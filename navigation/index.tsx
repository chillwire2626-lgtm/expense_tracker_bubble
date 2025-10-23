import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from 'react-native';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import UpdateDetailsScreen from '../screens/UpdateDetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import BottomNavigation from '../components/BottomNavigation';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Settings: undefined;
  UpdateDetails: { 
    trip: any;
    currentDetails?: any;
    onUpdate?: (details: any) => void;
  };
  Profile: undefined;
  Analytics: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Home' | 'Analytics' | 'Settings'>('Home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeScreen />;
      case 'Analytics':
        return <AnalyticsScreen />;
      case 'Settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {renderScreen()}
      <BottomNavigation activeTab={activeTab} onTabPress={setActiveTab} />
    </View>
  );
};

const AppNavigator: React.FC = () => {
  const { authState } = useFirebaseAuth();

  if (authState.isLoading) {
    // You could add a loading screen here
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {authState.isAuthenticated ? (
          <>
            <Stack.Screen
              name="Home"
              component={MainScreen}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="UpdateDetails"
              component={UpdateDetailsScreen}
              options={{
                headerShown: false,
              }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              headerShown: false,
            }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
