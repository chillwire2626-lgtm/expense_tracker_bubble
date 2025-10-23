import React from 'react';
import { StatusBar } from 'react-native';
import { AuthProvider } from './hooks/useFirebaseAuth';
import AppNavigator from './navigation';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <StatusBar barStyle="light-content" backgroundColor="#007AFF" />
      <AppNavigator />
    </AuthProvider>
  );
};

export default App;