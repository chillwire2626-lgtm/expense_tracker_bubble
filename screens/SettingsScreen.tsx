import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useColorScheme } from 'react-native';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';
import { colors } from '../lib/colors';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import IconButton from '../components/IconButton';
import ProfileUpdateModal from '../components/ProfileUpdateModal';
import CustomEntriesManager from '../components/CustomEntriesManager';
import AppHeader from '../components/AppHeader';
import { useCustomEntries } from '../hooks/useCustomEntries';
import { LogOut, User, Trash2, Edit } from 'lucide-react-native';

const SettingsScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { authState, logout } = useFirebaseAuth();
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  const {
    customQuickOptions,
    customCurrencies,
    customCategories,
    addCustomQuickOption,
    removeCustomQuickOption,
    addCustomCurrency,
    removeCustomCurrency,
    addCustomCategory,
    removeCustomCategory,
  } = useCustomEntries();

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all your trips and expenses. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Data',
          style: 'destructive',
          onPress: () => {
            // In a real app, you would implement this functionality
            Alert.alert('Info', 'Clear data functionality would be implemented here');
          },
        },
      ]
    );
  };

  const handleUpdateProfile = async (profileData: {
    name: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    password: string;
    profilePic?: string;
  }) => {
    try {
      // Update user profile in Firebase
      const { firestore, auth } = require('../lib/firebase');
      const user = auth().currentUser;
      
      if (user) {
        // Update display name in Firebase Auth
        if (profileData.name) {
          await user.updateProfile({
            displayName: profileData.name,
          });
        }
        
        // Update user document in Firestore
        await firestore().collection('users').doc(user.uid).set({
          name: profileData.name || '',
          email: profileData.email || '',
          phone: profileData.phone || '',
          dateOfBirth: profileData.dateOfBirth || '',
          profilePic: profileData.profilePic || '',
          updatedAt: firestore.FieldValue.serverTimestamp(),
        }, { merge: true });
        
        Alert.alert('Success', 'Profile updated successfully!');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  return (
    <View style={styles.mainContainer}>
      <AppHeader title="Expense Bubble" />
      <GradientBackground>
        <ScrollView style={styles.container}>
          <Card style={styles.userCard}>
          <View style={styles.userInfo}>
            <View style={[styles.avatar, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}>
              <User size={24} color="#FFFFFF" />
            </View>
            <View style={styles.userDetails}>
              <Text style={[styles.userName, { color: isDark ? colors.dark.text : colors.light.text }]}>
                {authState.user?.name || 'User'}
              </Text>
              <Text style={[styles.userEmail, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                {authState.user?.email || 'user@example.com'}
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.editButton}
              onPress={() => setShowProfileModal(true)}
            >
              <Edit size={20} color={isDark ? colors.dark.primary : colors.light.primary} />
            </TouchableOpacity>
          </View>
        </Card>

        <Card style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Account
          </Text>
          
          <IconButton
            icon={LogOut}
            title="Sign Out"
            onPress={handleLogout}
            style={styles.settingItem}
            color={colors.light.error}
          />
        </Card>

        <Card style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Data
          </Text>
          
          <IconButton
            icon={Trash2}
            title="Clear All Data"
            onPress={handleClearData}
            style={styles.settingItem}
            color={colors.light.error}
          />
        </Card>

        <Card style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Custom Entries
          </Text>
          
          <CustomEntriesManager
            title="Quick Options"
            entries={customQuickOptions}
            onAdd={addCustomQuickOption}
            onRemove={removeCustomQuickOption}
            placeholder="Enter custom quick option..."
          />
          
          <CustomEntriesManager
            title="Currencies"
            entries={customCurrencies}
            onAdd={addCustomCurrency}
            onRemove={removeCustomCurrency}
            placeholder="Enter custom currency..."
          />
          
          <CustomEntriesManager
            title="Categories"
            entries={customCategories}
            onAdd={addCustomCategory}
            onRemove={removeCustomCategory}
            placeholder="Enter custom category..."
          />
        </Card>

        <Card style={styles.infoCard}>
          <Text style={[styles.infoTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            About Expense Bubbles
          </Text>
          <Text style={[styles.infoText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
            Version 1.0.0{'\n'}
            Track your trip expenses with beautiful bubble visualizations.
          </Text>
        </Card>
      </ScrollView>

      <ProfileUpdateModal
        visible={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        onUpdateProfile={handleUpdateProfile}
        currentProfile={{
          name: authState.user?.name || '',
          email: authState.user?.email || '',
          phone: '',
          dateOfBirth: '',
        }}
      />
      </GradientBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  userCard: {
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  userDetails: {
    flex: 1,
  },
  editButton: {
    padding: 8,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  sectionCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  settingItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  infoCard: {
    marginBottom: 32,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default SettingsScreen;
