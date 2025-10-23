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
} from 'react-native';
import { X, Plus } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';
import Card from './Card';

interface CreateGroupModalProps {
  visible: boolean;
  onClose: () => void;
  onCreateTrip: (name: string) => void;
}

const CreateGroupModal: React.FC<CreateGroupModalProps> = ({
  visible,
  onClose,
  onCreateTrip,
}) => {
  const [tripName, setTripName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Travel-Trip');
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const TRIP_CATEGORIES = ['Travel-Trip', 'Monthly Expense'];

  const handleCreate = () => {
    if (tripName.trim().length === 0) {
      Alert.alert('Error', 'Please enter a trip name');
      return;
    }

    onCreateTrip(tripName.trim());
    setTripName('');
    onClose();
  };

  const handleClose = () => {
    setTripName('');
    setSelectedCategory('Travel-Trip');
    setShowAddCategory(false);
    setNewCategory('');
    onClose();
  };

  const handleAddCustomCategory = () => {
    if (newCategory.trim()) {
      setSelectedCategory(newCategory.trim());
      setNewCategory('');
      setShowAddCategory(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          style={[styles.container, { backgroundColor: isDark ? colors.dark.background : colors.light.background }]}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
        <View style={[styles.headerBar, { backgroundColor: '#4A90E2' }]}>
          <View style={styles.headerGradient}>
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>
                Create New Trip/Expense
              </Text>
            </View>
          </View>
        </View>

        <Card style={styles.card}>
          <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Trip/Expense Name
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
            value={tripName}
            onChangeText={setTripName}
            placeholder="Enter trip/expense name..."
            placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
            autoFocus
            maxLength={50}
          />
        </Card>

        <Card style={styles.card}>
          <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Category
          </Text>
          <View style={styles.categoryGrid}>
            {TRIP_CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: selectedCategory === category
                      ? (isDark ? colors.dark.primary : colors.light.primary)
                      : (isDark ? colors.dark.surface : colors.light.surface),
                    borderColor: isDark ? colors.dark.border : colors.light.border,
                  },
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: selectedCategory === category
                        ? '#FFFFFF'
                        : (isDark ? colors.dark.text : colors.light.text),
                    },
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[
                styles.addCategoryButton,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              onPress={() => setShowAddCategory(!showAddCategory)}
            >
              <Plus size={16} color={isDark ? colors.dark.text : colors.light.text} />
            </TouchableOpacity>
          </View>
          
          {showAddCategory && (
            <View style={styles.addCategoryContainer}>
              <TextInput
                style={[
                  styles.addCategoryInput,
                  {
                    backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                    color: isDark ? colors.dark.text : colors.light.text,
                    borderColor: isDark ? colors.dark.border : colors.light.border,
                  },
                ]}
                value={newCategory}
                onChangeText={setNewCategory}
                placeholder="Enter custom category..."
                placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
                autoFocus
              />
              <TouchableOpacity
                style={[styles.addCategoryConfirmButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
                onPress={handleAddCustomCategory}
              >
                <Text style={styles.addCategoryConfirmText}>Add</Text>
              </TouchableOpacity>
            </View>
          )}
        </Card>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton, { backgroundColor: '#FF6B6B' }]}
            onPress={handleClose}
          >
            <Text style={styles.cancelButtonText}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.createButton, { backgroundColor: '#4CAF50' }]}
            onPress={handleCreate}
          >
            <Text style={styles.createButtonText}>Create Trip</Text>
          </TouchableOpacity>
        </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    padding: 20,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  headerBar: {
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
    // 3D effect with gradient-like appearance
    borderBottomWidth: 3,
    borderBottomColor: '#357ABD',
    // Inner shadow effect
    borderTopWidth: 1,
    borderTopColor: '#5BA0F2',
    // Reduce width by adding margins
    marginHorizontal: 20,
    marginTop: 10,
  },
  headerGradient: {
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    // Subtle inner highlight
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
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
    // backgroundColor set dynamically
  },
  createButton: {
    // backgroundColor set dynamically
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 80,
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  addCategoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    width: 40,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addCategoryContainer: {
    marginTop: 8,
    flexDirection: 'row',
    gap: 8,
  },
  addCategoryInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
  },
  addCategoryConfirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addCategoryConfirmText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default CreateGroupModal;
