import React, { useState, useEffect } from 'react';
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
} from 'react-native';
import { X } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';
import Card from './Card';

interface RenameModalProps {
  visible: boolean;
  currentName: string;
  onClose: () => void;
  onRename: (newName: string) => void;
  title?: string;
}

const RenameModal: React.FC<RenameModalProps> = ({
  visible,
  currentName,
  onClose,
  onRename,
  title = 'Rename',
}) => {
  const [newName, setNewName] = useState(currentName);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  useEffect(() => {
    setNewName(currentName);
  }, [currentName, visible]);

  const handleRename = () => {
    if (newName.trim().length === 0) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }

    if (newName.trim() === currentName) {
      onClose();
      return;
    }

    onRename(newName.trim());
    onClose();
  };

  const handleClose = () => {
    setNewName(currentName);
    onClose();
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
          <Text style={[styles.title, { color: isDark ? colors.dark.text : colors.light.text }]}>
            {title}
          </Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <X size={24} color={isDark ? colors.dark.text : colors.light.text} />
          </TouchableOpacity>
        </View>

        <Card style={styles.card}>
          <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Name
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
            value={newName}
            onChangeText={setNewName}
            placeholder="Enter name..."
            placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
            autoFocus
            maxLength={50}
          />
        </Card>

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
            style={[styles.button, styles.renameButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
            onPress={handleRename}
          >
            <Text style={styles.renameButtonText}>Save</Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
  },
  card: {
    marginBottom: 20,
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
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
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
  renameButton: {
    // backgroundColor set dynamically
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  renameButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default RenameModal;
