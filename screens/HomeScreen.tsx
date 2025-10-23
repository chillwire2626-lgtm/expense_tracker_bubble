import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import { useFirebaseTrips } from '../hooks/useFirebaseTrips';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';
import { colors } from '../lib/colors';
import { formatCurrency } from '../lib/utils';
import { Trip, Entry, Currency } from '../types';
import GradientBackground from '../components/GradientBackground';
import AppHeader from '../components/AppHeader';
import Bubble from '../components/Bubble';
import MiniBubble from '../components/MiniBubble';
import FAB from '../components/FAB';
import IconButton from '../components/IconButton';
import CreateGroupModal from '../components/CreateGroupModal';
import AddEntryModal from '../components/AddEntryModal';
import RenameModal from '../components/RenameModal';
import { Settings, Plus, Edit, Trash2, X, Calendar, FileText } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAddEntryModal, setShowAddEntryModal] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [tripDetails, setTripDetails] = useState<{
    startDate?: string;
    endDate?: string;
    notes?: string;
  }>({});
  
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const { trips, isLoading, addTrip, removeTrip, updateTripName, addEntry, updateEntry, removeEntry, getTripTotal, getExpenseNames } = useFirebaseTrips();
  const { authState } = useFirebaseAuth();

  const handleTripPress = (trip: Trip) => {
    setSelectedTrip(trip);
  };

  const handleCloseTripDetail = () => {
    setSelectedTrip(null);
  };

  const handleCreateTrip = (name: string) => {
    addTrip(name);
  };

  const handleAddEntry = (name: string, amount: number, currency: Currency, category: string) => {
    if (selectedTrip) {
      addEntry(selectedTrip.id, name, amount, currency, category);
    }
  };

  const handleRenameTrip = (newName: string) => {
    if (selectedTrip) {
      updateTripName(selectedTrip.id, newName);
      setSelectedTrip({ ...selectedTrip, name: newName });
    }
  };

  const handleUpdateTripDetails = (details: {
    startDate: string;
    endDate: string;
    notes: string;
  }) => {
    setTripDetails(details);
    Alert.alert('Success', 'Trip details updated successfully!');
  };


  const handleDeleteTrip = () => {
    if (selectedTrip) {
      Alert.alert(
        'Delete Trip',
        `Are you sure you want to delete "${selectedTrip.name}"? This action cannot be undone.`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              removeTrip(selectedTrip.id);
              handleCloseTripDetail();
            },
          },
        ]
      );
    }
  };

  const handleDeleteEntry = (entry: Entry) => {
    if (selectedTrip) {
      Alert.alert(
        'Delete Entry',
        `Are you sure you want to delete "${entry.name}"?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => removeEntry(selectedTrip.id, entry.id),
          },
        ]
      );
    }
  };

  const renderTripBubble = ({ item, index }: { item: Trip; index: number }) => (
    <Bubble trip={item} index={index} onPress={() => handleTripPress(item)} />
  );

  const renderEntryBubble = ({ item }: { item: Entry }) => (
    <MiniBubble entry={item} />
  );

  const totalExpenses = trips.reduce((total, trip) => {
    return total + trip.entries.reduce((tripTotal, entry) => tripTotal + entry.amount, 0);
  }, 0);

  if (isLoading) {
    return (
      <GradientBackground>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: isDark ? colors.dark.text : colors.light.text }]}>
            Loading your trips...
          </Text>
        </View>
      </GradientBackground>
    );
  }

  return (
    <View style={styles.mainContainer}>
      <AppHeader title="Expense Bubble" />
      <GradientBackground>
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={[styles.greeting, { color: isDark ? colors.dark.text : colors.light.text }]}>
                Hello, {authState.user?.name || 'User'}!
              </Text>
              <Text style={[styles.totalText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                Total Expenses: {formatCurrency(totalExpenses)}
              </Text>
            </View>
            <IconButton
              icon={Settings}
              onPress={() => navigation.navigate('Settings' as never)}
              size={24}
            />
          </View>

        {trips.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
              No trips yet. Create your first trip to get started!
            </Text>
          </View>
        ) : (
          <FlatList
            data={trips}
            renderItem={renderTripBubble}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.tripsList}
            showsVerticalScrollIndicator={false}
          />
        )}

        <FAB onPress={() => setShowCreateModal(true)} />

        {/* Trip Detail Modal */}
        <Modal
          visible={selectedTrip !== null}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={handleCloseTripDetail}
        >
          {selectedTrip && (
            <GradientBackground>
              <View style={styles.tripDetailContainer}>
                <View style={styles.tripDetailHeader}>
                  <View style={styles.tripDetailTitle}>
                    <Text style={[styles.tripName, { color: isDark ? colors.dark.text : colors.light.text }]}>
                      {selectedTrip.name}
                    </Text>
                    {(tripDetails.startDate || tripDetails.endDate) && (
                      <View style={styles.periodContainer}>
                        <Calendar size={16} color="#FF6B6B" />
                        <Text style={[styles.periodText, { color: '#FF6B6B' }]}>
                          {tripDetails.startDate && tripDetails.endDate 
                            ? `${tripDetails.startDate} - ${tripDetails.endDate}`
                            : tripDetails.startDate || tripDetails.endDate
                          }
                        </Text>
                      </View>
                    )}
                    <Text style={[styles.tripTotal, { color: isDark ? colors.dark.primary : colors.light.primary }]}>
                      {formatCurrency(
                        selectedTrip.entries.reduce((total, entry) => total + entry.amount, 0),
                        selectedTrip.entries[0]?.currency || 'USD'
                      )}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={handleCloseTripDetail} style={styles.closeButton}>
                    <X size={24} color={isDark ? colors.dark.text : colors.light.text} />
                  </TouchableOpacity>
                </View>

                <View style={styles.tripActions}>
                  <IconButton
                    icon={Plus}
                    title="Add Entry"
                    onPress={() => setShowAddEntryModal(true)}
                    style={styles.actionButton}
                  />
                  <IconButton
                    icon={Edit}
                    title="Rename"
                    onPress={() => setShowRenameModal(true)}
                    style={styles.actionButton}
                  />
                  <IconButton
                    icon={Trash2}
                    title="Delete"
                    onPress={handleDeleteTrip}
                    style={styles.actionButton}
                  />
                </View>

                {selectedTrip.entries.length === 0 ? (
                  <View style={styles.emptyEntriesContainer}>
                    <Text style={[styles.emptyEntriesText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
                      No entries yet. Add your first expense!
                    </Text>
                  </View>
                ) : (
                  <FlatList
                    data={selectedTrip.entries}
                    renderItem={renderEntryBubble}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.entriesList}
                    showsVerticalScrollIndicator={false}
                  />
                )}

                {/* Update Details Button */}
                <TouchableOpacity
                  style={[styles.updateDetailsButton, { backgroundColor: '#9C27B0' }]}
                  onPress={() => navigation.navigate('UpdateDetails', { 
                    trip: selectedTrip,
                    currentDetails: tripDetails,
                    onUpdate: handleUpdateTripDetails
                  })}
                >
                  <Calendar size={24} color="#FFFFFF" />
                  <Text style={styles.updateDetailsButtonText}>Update Details</Text>
                </TouchableOpacity>
              </View>
            </GradientBackground>
          )}
        </Modal>

        <CreateGroupModal
          visible={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onCreateTrip={handleCreateTrip}
        />

        <AddEntryModal
          visible={showAddEntryModal}
          onClose={() => setShowAddEntryModal(false)}
          onAddEntry={handleAddEntry}
        />

        <RenameModal
          visible={showRenameModal}
          currentName={selectedTrip?.name || ''}
          onClose={() => setShowRenameModal(false)}
          onRename={handleRenameTrip}
          title="Rename Trip"
        />

      </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  totalText: {
    fontSize: 16,
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  tripsList: {
    padding: 10,
    paddingBottom: 100,
  },
  tripDetailContainer: {
    flex: 1,
    padding: 20,
  },
  tripDetailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    paddingTop: 20,
  },
  tripDetailTitle: {
    flex: 1,
  },
  periodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  periodText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  updateDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  updateDetailsButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  tripName: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tripTotal: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
  },
  tripActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E9ECEF',
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
  },
  emptyEntriesContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyEntriesText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  entriesList: {
    paddingBottom: 20,
  },
});

export default HomeScreen;
