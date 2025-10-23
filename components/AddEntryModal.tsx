import React, { useState, useRef, useEffect } from 'react';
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
} from 'react-native';
import { X, Plus } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';
import { Currency } from '../types';
import Card from './Card';
import { useCustomEntries } from '../hooks/useCustomEntries';

interface AddEntryModalProps {
  visible: boolean;
  onClose: () => void;
  onAddEntry: (name: string, amount: number, currency: Currency, category: string) => void;
}

const CURRENCIES: Currency[] = ['USD', 'EUR', 'GBP', 'INR'];
const CATEGORIES = ['Food', 'Transport', 'Accommodation', 'Entertainment', 'Shopping', 'Other'];
const QUICK_EXPENSE_OPTIONS = ['Flights', 'Airport Cab', 'Breakfast', 'Dinner', 'Lunch'];

const AddEntryModal: React.FC<AddEntryModalProps> = ({
  visible,
  onClose,
  onAddEntry,
}) => {
  const [entryName, setEntryName] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('INR');
  const [selectedCategory, setSelectedCategory] = useState('Other');
  const [showAddQuickOption, setShowAddQuickOption] = useState(false);
  const [showAddCurrency, setShowAddCurrency] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newQuickOption, setNewQuickOption] = useState('');
  const [newCurrency, setNewCurrency] = useState('');
  const [newCategory, setNewCategory] = useState('');
  
  const amountInputRef = useRef<TextInput>(null);
  
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const {
    customQuickOptions,
    customCurrencies,
    customCategories,
    addCustomQuickOption,
    addCustomCurrency,
    addCustomCategory,
  } = useCustomEntries();

  const handleAdd = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    // Use category as entry name if no entry name is provided
    const finalEntryName = entryName.trim().length > 0 ? entryName.trim() : selectedCategory;

    onAddEntry(finalEntryName, numAmount, selectedCurrency, selectedCategory);
    setEntryName('');
    setAmount('');
    setSelectedCurrency('INR');
    setSelectedCategory('Other');
    onClose();
  };

  const handleClose = () => {
    setEntryName('');
    setAmount('');
    setSelectedCurrency('INR');
    setSelectedCategory('Other');
    onClose();
  };

  const handleQuickExpenseSelect = (expenseName: string) => {
    setEntryName(expenseName);
    // Auto-focus amount field after a short delay
    setTimeout(() => {
      amountInputRef.current?.focus();
    }, 100);
  };

  const handleAddCustomQuickOption = async () => {
    if (newQuickOption.trim()) {
      const success = await addCustomQuickOption(newQuickOption.trim());
      if (success) {
        setNewQuickOption('');
        setShowAddQuickOption(false);
        Alert.alert('Success', 'Custom quick option added!');
      } else {
        Alert.alert('Error', 'This option already exists!');
      }
    }
  };

  const handleAddCustomCurrency = async () => {
    if (newCurrency.trim()) {
      const success = await addCustomCurrency(newCurrency.trim());
      if (success) {
        setNewCurrency('');
        setShowAddCurrency(false);
        Alert.alert('Success', 'Custom currency added!');
      } else {
        Alert.alert('Error', 'This currency already exists!');
      }
    }
  };

  const handleAddCustomCategory = async () => {
    if (newCategory.trim()) {
      const success = await addCustomCategory(newCategory.trim());
      if (success) {
        setNewCategory('');
        setShowAddCategory(false);
        Alert.alert('Success', 'Custom category added!');
      } else {
        Alert.alert('Error', 'This category already exists!');
      }
    }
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
            Add Expense Entry
          </Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <X size={24} color={isDark ? colors.dark.text : colors.light.text} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView}>
          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Expense Name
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
              value={entryName}
              onChangeText={setEntryName}
              placeholder="Enter expense name..."
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              autoFocus
              maxLength={50}
            />
            
            {/* Quick Expense Options */}
            <View style={styles.quickOptionsContainer}>
              <Text style={[styles.quickOptionsLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                Quick Options:
              </Text>
              <View style={styles.quickOptionsGrid}>
                {QUICK_EXPENSE_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.quickOptionButton,
                      {
                        backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                        borderColor: isDark ? colors.dark.border : colors.light.border,
                      },
                    ]}
                    onPress={() => handleQuickExpenseSelect(option)}
                  >
                    <Text
                      style={[
                        styles.quickOptionText,
                        { color: isDark ? colors.dark.text : colors.light.text },
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
                {customQuickOptions.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.quickOptionButton,
                      {
                        backgroundColor: isDark ? colors.dark.primary : colors.light.primary,
                        borderColor: isDark ? colors.dark.primary : colors.light.primary,
                      },
                    ]}
                    onPress={() => handleQuickExpenseSelect(option)}
                  >
                    <Text
                      style={[
                        styles.quickOptionText,
                        { color: '#FFFFFF' },
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity
                  style={[
                    styles.addOptionButton,
                    {
                      backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                      borderColor: isDark ? colors.dark.border : colors.light.border,
                    },
                  ]}
                  onPress={() => setShowAddQuickOption(!showAddQuickOption)}
                >
                  <Plus size={16} color={isDark ? colors.dark.text : colors.light.text} />
                </TouchableOpacity>
              </View>
              
              {showAddQuickOption && (
                <View style={styles.addOptionContainer}>
                  <TextInput
                    style={[
                      styles.addOptionInput,
                      {
                        backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                        color: isDark ? colors.dark.text : colors.light.text,
                        borderColor: isDark ? colors.dark.border : colors.light.border,
                      },
                    ]}
                    value={newQuickOption}
                    onChangeText={setNewQuickOption}
                    placeholder="Enter custom option..."
                    placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
                    autoFocus
                  />
                  <TouchableOpacity
                    style={[styles.addOptionConfirmButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
                    onPress={handleAddCustomQuickOption}
                  >
                    <Text style={styles.addOptionConfirmText}>Add</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </Card>

          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Amount
            </Text>
            <TextInput
              ref={amountInputRef}
              style={[
                styles.input,
                {
                  backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                  color: isDark ? colors.dark.text : colors.light.text,
                  borderColor: isDark ? colors.dark.border : colors.light.border,
                },
              ]}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
              keyboardType="numeric"
              onFocus={() => {
                // Auto-open keyboard when focused
                setTimeout(() => {
                  amountInputRef.current?.focus();
                }, 50);
              }}
            />
          </Card>

          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Currency
            </Text>
            <View style={styles.optionGrid}>
              {CURRENCIES.map((currency) => (
                <TouchableOpacity
                  key={currency}
                  style={[
                    styles.optionButton,
                    {
                      backgroundColor: selectedCurrency === currency
                        ? (isDark ? colors.dark.primary : colors.light.primary)
                        : (isDark ? colors.dark.surface : colors.light.surface),
                      borderColor: isDark ? colors.dark.border : colors.light.border,
                    },
                  ]}
                  onPress={() => setSelectedCurrency(currency as Currency)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: selectedCurrency === currency
                          ? '#FFFFFF'
                          : (isDark ? colors.dark.text : colors.light.text),
                      },
                    ]}
                  >
                    {currency}
                  </Text>
                </TouchableOpacity>
              ))}
              {customCurrencies.map((currency) => (
                <TouchableOpacity
                  key={currency}
                  style={[
                    styles.optionButton,
                    {
                      backgroundColor: selectedCurrency === currency
                        ? (isDark ? colors.dark.primary : colors.light.primary)
                        : (isDark ? colors.dark.surface : colors.light.surface),
                      borderColor: isDark ? colors.dark.border : colors.light.border,
                    },
                  ]}
                  onPress={() => setSelectedCurrency(currency as Currency)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: selectedCurrency === currency
                          ? '#FFFFFF'
                          : (isDark ? colors.dark.text : colors.light.text),
                      },
                    ]}
                  >
                    {currency}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[
                  styles.addOptionButton,
                  {
                    backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                    borderColor: isDark ? colors.dark.border : colors.light.border,
                  },
                ]}
                onPress={() => setShowAddCurrency(!showAddCurrency)}
              >
                <Plus size={16} color={isDark ? colors.dark.text : colors.light.text} />
              </TouchableOpacity>
            </View>
            
            {showAddCurrency && (
              <View style={styles.addOptionContainer}>
                <TextInput
                  style={[
                    styles.addOptionInput,
                    {
                      backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                      color: isDark ? colors.dark.text : colors.light.text,
                      borderColor: isDark ? colors.dark.border : colors.light.border,
                    },
                  ]}
                  value={newCurrency}
                  onChangeText={setNewCurrency}
                  placeholder="Enter custom currency..."
                  placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
                  autoFocus
                />
                <TouchableOpacity
                  style={[styles.addOptionConfirmButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
                  onPress={handleAddCustomCurrency}
                >
                  <Text style={styles.addOptionConfirmText}>Add</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>

          <Card style={styles.card}>
            <Text style={[styles.label, { color: isDark ? colors.dark.text : colors.light.text }]}>
              Category
            </Text>
            <View style={styles.optionGrid}>
              {CATEGORIES.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.optionButton,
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
                      styles.optionText,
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
              {customCategories.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.optionButton,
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
                      styles.optionText,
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
                  styles.addOptionButton,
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
              <View style={styles.addOptionContainer}>
                <TextInput
                  style={[
                    styles.addOptionInput,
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
                  style={[styles.addOptionConfirmButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
                  onPress={handleAddCustomCategory}
                >
                  <Text style={styles.addOptionConfirmText}>Add</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>
        </ScrollView>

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
            style={[styles.button, styles.addButton, { backgroundColor: '#4CAF50' }]}
            onPress={handleAdd}
          >
            <Text style={styles.addButtonText}>Add Entry</Text>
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
  quickOptionsContainer: {
    marginTop: 12,
  },
  quickOptionsLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  quickOptionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickOptionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  quickOptionText: {
    fontSize: 12,
    fontWeight: '500',
  },
  addOptionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    width: 32,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addOptionContainer: {
    marginTop: 8,
    flexDirection: 'row',
    gap: 8,
  },
  addOptionInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    fontSize: 14,
  },
  addOptionConfirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addOptionConfirmText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 60,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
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
  addButton: {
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
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default AddEntryModal;
