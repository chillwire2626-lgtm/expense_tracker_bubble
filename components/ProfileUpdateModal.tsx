import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { X, Camera, User, ArrowLeft } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';
import Card from './Card';

interface ProfileUpdateModalProps {
  visible: boolean;
  onClose: () => void;
  onUpdateProfile: (profileData: {
    name: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    password: string;
    profilePic?: string;
  }) => void;
  currentProfile?: {
    name: string;
    email: string;
    phone?: string;
    dateOfBirth?: string;
    profilePic?: string;
  };
}

const ProfileUpdateModal: React.FC<ProfileUpdateModalProps> = ({
  visible,
  onClose,
  onUpdateProfile,
  currentProfile,
}) => {
  const [name, setName] = useState(currentProfile?.name || '');
  const [email, setEmail] = useState(currentProfile?.email || '');
  const [phone, setPhone] = useState(currentProfile?.phone || '');
  const [dateOfBirth, setDateOfBirth] = useState(currentProfile?.dateOfBirth || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profilePic, setProfilePic] = useState(currentProfile?.profilePic || '');
  
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleUpdate = () => {
    // Only validate password confirmation if password is provided
    if (password.length > 0 && password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    onUpdateProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      dateOfBirth: dateOfBirth.trim(),
      password: password,
      profilePic: profilePic,
    });

    // Reset form
    setPassword('');
    setConfirmPassword('');
    onClose();
  };

  const handleClose = () => {
    setName(currentProfile?.name || '');
    setEmail(currentProfile?.email || '');
    setPhone(currentProfile?.phone || '');
    setDateOfBirth(currentProfile?.dateOfBirth || '');
    setPassword('');
    setConfirmPassword('');
    setProfilePic(currentProfile?.profilePic || '');
    onClose();
  };

  const handleImagePicker = () => {
    // In a real app, you would implement image picker functionality here
    Alert.alert('Info', 'Image picker functionality would be implemented here');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: isDark ? colors.dark.background : colors.light.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.backButton}>
            <ArrowLeft size={24} color={isDark ? colors.dark.text : colors.light.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Update Profile
          </Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <X size={24} color={isDark ? colors.dark.text : colors.light.text} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView}>
          {/* Profile Picture */}
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Profile Picture
            </Text>
            <View style={styles.profilePicContainer}>
              {profilePic ? (
                <Image source={{ uri: profilePic }} style={styles.profilePic} />
              ) : (
                <View style={[styles.profilePicPlaceholder, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}>
                  <User size={40} color="#FFFFFF" />
                </View>
              )}
              <TouchableOpacity style={styles.cameraButton} onPress={handleImagePicker}>
                <Camera size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </Card>

          {/* Name */}
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Full Name
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  color: isDark ? colors.dark.text : colors.light.text,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name..."
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              maxLength={50}
            />
          </Card>

          {/* Email */}
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Email
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  color: isDark ? colors.dark.text : colors.light.text,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email..."
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
              maxLength={100}
            />
          </Card>

          {/* Phone */}
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Phone Number
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  color: isDark ? colors.dark.text : colors.light.text,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter your phone number..."
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              keyboardType="phone-pad"
              maxLength={15}
            />
          </Card>

          {/* Date of Birth */}
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Date of Birth
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  color: isDark ? colors.dark.text : colors.light.text,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
              placeholder="DD/MM/YYYY"
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              maxLength={10}
            />
          </Card>

          {/* Password */}
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              New Password (Optional)
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  color: isDark ? colors.dark.text : colors.light.text,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter new password..."
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              secureTextEntry
              maxLength={50}
            />
          </Card>

          {/* Confirm Password */}
          {password.length > 0 && (
            <Card style={styles.card}>
              <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
                Confirm Password
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                    color: isDark ? colors.dark.text : colors.light.text,
                    borderColor: isDark ? colors.dark.border : colors.light.border,
                  },
                ]}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm new password..."
                placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
                secureTextEntry
                maxLength={50}
              />
            </Card>
          )}
        </ScrollView>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={handleClose}
          >
            <Text style={[styles.buttonText, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.updateButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
            onPress={handleUpdate}
          >
            <Text style={styles.updateButtonText}>Update Profile</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 20,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  card: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  profilePicContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  profilePicPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#007AFF',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  updateButton: {
    // backgroundColor set dynamically
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  updateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ProfileUpdateModal;
