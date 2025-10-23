import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import { ArrowLeft, Calendar, FileText, Save, X } from 'lucide-react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors } from '../lib/colors';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import { Trip } from '../types';

type RootStackParamList = {
  UpdateDetails: { 
    trip: Trip;
    currentDetails?: any;
    onUpdate?: (details: any) => void;
  };
};

type UpdateDetailsRouteProp = RouteProp<RootStackParamList, 'UpdateDetails'>;

const { width, height } = Dimensions.get('window');

const UpdateDetailsScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<UpdateDetailsRouteProp>();
  const { trip, currentDetails, onUpdate } = route.params;
  
  const [fromDate, setFromDate] = useState(currentDetails?.startDate || '');
  const [toDate, setToDate] = useState(currentDetails?.endDate || '');
  const [notes, setNotes] = useState(currentDetails?.notes || '');
  const [showNotesInput, setShowNotesInput] = useState(false);
  const [showFromDatePicker, setShowFromDatePicker] = useState(false);
  const [showToDatePicker, setShowToDatePicker] = useState(false);
  const [fromDateValue, setFromDateValue] = useState(new Date());
  const [toDateValue, setToDateValue] = useState(new Date());
  
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleSave = () => {
    if (!fromDate || !toDate) {
      Alert.alert('Missing Information', 'Please fill in both From Date and To Date.');
      return;
    }

    const details = {
      startDate: fromDate,
      endDate: toDate,
      notes: notes,
    };

    if (onUpdate) {
      onUpdate(details);
    }

    Alert.alert(
      'Success! 🎉',
      'Trip details updated successfully!',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleFromDateChange = (event: any, selectedDate?: Date) => {
    setShowFromDatePicker(false);
    if (selectedDate) {
      setFromDateValue(selectedDate);
      setFromDate(formatDate(selectedDate));
    }
  };

  const handleToDateChange = (event: any, selectedDate?: Date) => {
    setShowToDatePicker(false);
    if (selectedDate) {
      setToDateValue(selectedDate);
      setToDate(formatDate(selectedDate));
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const toggleNotesInput = () => {
    setShowNotesInput(!showNotesInput);
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <ArrowLeft size={24} color={isDark ? colors.dark.text : colors.light.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Update Details
          </Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Trip Info Card */}
          <Card style={[styles.tripInfoCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={styles.tripInfoContent}>
              <Text style={[styles.tripName, { color: isDark ? colors.dark.text : colors.light.text }]}>
                {trip.name}
              </Text>
              <Text style={[styles.tripAmount, { color: '#4A90E2' }]}>
                ₹{trip.entries.reduce((sum, entry) => sum + entry.amount, 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </Text>
            </View>
          </Card>

          {/* Date Section */}
          <Card style={[styles.sectionCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={styles.sectionHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#FF6B6B' }]}>
                <Calendar size={24} color="#FFFFFF" />
              </View>
              <Text style={[styles.sectionTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
                Trip Period
              </Text>
            </View>
            
            <View style={styles.dateContainer}>
              <View style={styles.dateInputWrapper}>
                <Text style={[styles.dateLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                  From Date
                </Text>
                <TouchableOpacity
                  style={[
                    styles.dateInput,
                    {
                      backgroundColor: isDark ? colors.dark.background : colors.light.background,
                      borderColor: '#FF6B6B',
                    },
                  ]}
                  onPress={() => setShowFromDatePicker(true)}
                >
                  <Text style={[
                    styles.dateInputText,
                    { color: fromDate ? (isDark ? colors.dark.text : colors.light.text) : (isDark ? colors.dark.textSecondary : colors.light.textSecondary) }
                  ]}>
                    {fromDate || 'DD/MM/YYYY'}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.dateInputWrapper}>
                <Text style={[styles.dateLabel, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                  To Date
                </Text>
                <TouchableOpacity
                  style={[
                    styles.dateInput,
                    {
                      backgroundColor: isDark ? colors.dark.background : colors.light.background,
                      borderColor: '#4CAF50',
                    },
                  ]}
                  onPress={() => setShowToDatePicker(true)}
                >
                  <Text style={[
                    styles.dateInputText,
                    { color: toDate ? (isDark ? colors.dark.text : colors.light.text) : (isDark ? colors.dark.textSecondary : colors.light.textSecondary) }
                  ]}>
                    {toDate || 'DD/MM/YYYY'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card>

          {/* Notes Section */}
          <Card style={[styles.sectionCard, { backgroundColor: isDark ? colors.dark.surface : colors.light.surface }]}>
            <View style={styles.sectionHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#9C27B0' }]}>
                <FileText size={24} color="#FFFFFF" />
              </View>
              <Text style={[styles.sectionTitle, { color: isDark ? colors.dark.text : colors.light.text }]}>
                Notes
              </Text>
            </View>
            
            {!showNotesInput ? (
              <TouchableOpacity
                style={[styles.addNotesButton, { backgroundColor: '#9C27B0' }]}
                onPress={toggleNotesInput}
              >
                <FileText size={20} color="#FFFFFF" />
                <Text style={styles.addNotesText}>Add Notes</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.notesInputContainer}>
                <View style={styles.notesHeader}>
                  <Text style={[styles.notesLabel, { color: isDark ? colors.dark.text : colors.light.text }]}>
                    Your Notes
                  </Text>
                  <TouchableOpacity onPress={toggleNotesInput} style={styles.closeNotesButton}>
                    <X size={20} color={isDark ? colors.dark.textSecondary : colors.light.textSecondary} />
                  </TouchableOpacity>
                </View>
                <TextInput
                  style={[
                    styles.notesInput,
                    {
                      backgroundColor: isDark ? colors.dark.background : colors.light.background,
                      color: isDark ? colors.dark.text : colors.light.text,
                      borderColor: '#9C27B0',
                    },
                  ]}
                  value={notes}
                  onChangeText={setNotes}
                  placeholder="Write your notes about this trip..."
                  placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
                  multiline
                  numberOfLines={6}
                  textAlignVertical="top"
                  maxLength={500}
                />
                <Text style={[styles.characterCount, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                  {notes.length}/500 characters
                </Text>
              </View>
            )}
          </Card>

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: '#4CAF50' }]}
            onPress={handleSave}
          >
            <Save size={24} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>Save Details</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Date Pickers */}
        {showFromDatePicker && (
          <DateTimePicker
            value={fromDateValue}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleFromDateChange}
          />
        )}

        {showToDatePicker && (
          <DateTimePicker
            value={toDateValue}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleToDateChange}
          />
        )}
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  tripInfoCard: {
    marginTop: 20,
    marginBottom: 20,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  tripInfoContent: {
    alignItems: 'center',
  },
  tripName: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
    marginBottom: 8,
  },
  tripAmount: {
    fontSize: 24,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  sectionCard: {
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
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
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  dateContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  dateInputWrapper: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    marginBottom: 8,
  },
  dateInput: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  dateInputText: {
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
  addNotesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  addNotesText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    marginLeft: 8,
  },
  notesInputContainer: {
    marginTop: 8,
  },
  notesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  notesLabel: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
  },
  closeNotesButton: {
    padding: 4,
  },
  notesInput: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
    minHeight: 120,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  characterCount: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 4,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Regular',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 16,
    marginTop: 20,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
    marginLeft: 8,
  },
});

export default UpdateDetailsScreen;
