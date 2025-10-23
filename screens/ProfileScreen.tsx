import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useColorScheme } from 'react-native';
import { User, Mail, Calendar, Settings, LogOut, Edit3 } from 'lucide-react-native';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';
import { colors } from '../lib/colors';
import GradientBackground from '../components/GradientBackground';
import AppHeader from '../components/AppHeader';
import Card from '../components/Card';

const ProfileScreen: React.FC = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user, signOut } = useFirebaseAuth();

  const handleSignOut = () => {
    signOut();
  };

  const profileItems = [
    {
      icon: User,
      title: 'Personal Information',
      subtitle: 'Update your profile details',
      onPress: () => {},
    },
    {
      icon: Mail,
      title: 'Email Settings',
      subtitle: 'Manage email notifications',
      onPress: () => {},
    },
    {
      icon: Calendar,
      title: 'Trip History',
      subtitle: 'View all your past trips',
      onPress: () => {},
    },
    {
      icon: Settings,
      title: 'App Settings',
      subtitle: 'Customize your experience',
      onPress: () => {},
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <AppHeader title="Expense Bubble" />
      <GradientBackground>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Profile
          </Text>
        </View>

        {/* User Info Card */}
        <Card style={[styles.userCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
          <View style={styles.userInfo}>
            <View style={[styles.avatar, { backgroundColor: '#4A90E2' }]}>
              <User size={40} color="#FFFFFF" />
            </View>
            <View style={styles.userDetails}>
              <Text style={[styles.userName, { color: isDark ? colors.dark.text : colors.light.text }]}>
                {user?.displayName || 'User'}
              </Text>
              <Text style={[styles.userEmail, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                {user?.email || 'user@example.com'}
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Edit3 size={20} color="#4A90E2" />
            </TouchableOpacity>
          </View>
        </Card>

        {/* Profile Options */}
        <View style={styles.optionsContainer}>
          {profileItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                style={[styles.optionCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}
              >
                <TouchableOpacity
                  style={styles.optionButton}
                  onPress={item.onPress}
                  activeOpacity={0.7}
                >
                  <View style={[styles.optionIcon, { backgroundColor: '#4A90E2' }]}>
                    <Icon size={24} color="#FFFFFF" />
                  </View>
                  <View style={styles.optionContent}>
                    <Text style={[styles.optionTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
                      {item.title}
                    </Text>
                    <Text style={[styles.optionSubtitle, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                      {item.subtitle}
                    </Text>
                  </View>
                </TouchableOpacity>
              </Card>
            );
          })}
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          style={[styles.signOutButton, { backgroundColor: '#FF6B6B' }]}
          onPress={handleSignOut}
          activeOpacity={0.8}
        >
          <LogOut size={24} color="#FFFFFF" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
            Expense Bubbles v1.0.0
          </Text>
        </View>
      </ScrollView>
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
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
  },
  userCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
  editButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
  },
  optionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  optionCard: {
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 14,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  signOutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  versionText: {
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
});

export default ProfileScreen;
