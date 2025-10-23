import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
} from 'react-native';
import { Plus, Trash2 } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '../lib/colors';
import Card from './Card';
import { useCustomEntries } from '../hooks/useCustomEntries';

interface CustomEntriesManagerProps {
  title: string;
  entries: string[];
  onAdd: (entry: string) => Promise<boolean>;
  onRemove: (entry: string) => Promise<void>;
  placeholder: string;
}

const CustomEntriesManager: React.FC<CustomEntriesManagerProps> = ({
  title,
  entries,
  onAdd,
  onRemove,
  placeholder,
}) => {
  const [newEntry, setNewEntry] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const handleAdd = async () => {
    if (newEntry.trim()) {
      const success = await onAdd(newEntry.trim());
      if (success) {
        setNewEntry('');
        setIsAdding(false);
        Alert.alert('Success', 'Entry added successfully!');
      } else {
        Alert.alert('Error', 'This entry already exists!');
      }
    }
  };

  const handleRemove = (entry: string) => {
    Alert.alert(
      'Delete Entry',
      `Are you sure you want to delete "${entry}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onRemove(entry),
        },
      ]
    );
  };

  const renderEntry = ({ item }: { item: string }) => (
    <View style={styles.entryItem}>
      <Text style={[styles.entryText, { color: isDark ? colors.dark.text : colors.light.text }]}>
        {item}
      </Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleRemove(item)}
      >
        <Trash2 size={16} color="#FF6B6B" />
      </TouchableOpacity>
    </View>
  );

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: isDark ? colors.dark.text : colors.light.text }]}>
          {title}
        </Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
          onPress={() => setIsAdding(!isAdding)}
        >
          <Plus size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {isAdding && (
        <View style={styles.addContainer}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: isDark ? colors.dark.surface : colors.light.surface,
                color: isDark ? colors.dark.text : colors.light.text,
                borderColor: isDark ? colors.dark.border : colors.light.border,
              },
            ]}
            value={newEntry}
            onChangeText={setNewEntry}
            placeholder={placeholder}
            placeholderTextColor={isDark ? colors.dark.textSecondary : colors.light.textSecondary}
            autoFocus
          />
          <TouchableOpacity
            style={[styles.confirmButton, { backgroundColor: isDark ? colors.dark.primary : colors.light.primary }]}
            onPress={handleAdd}
          >
            <Text style={styles.confirmButtonText}>Add</Text>
          </TouchableOpacity>
        </View>
      )}

      {entries.length > 0 ? (
        <FlatList
          data={entries}
          renderItem={renderEntry}
          keyExtractor={(item) => item}
          style={styles.list}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <Text style={[styles.emptyText, { color: isDark ? colors.dark.textSecondary : colors.light.textSecondary }]}>
          No custom entries yet. Add some to get started!
        </Text>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  confirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    maxHeight: 200,
  },
  entryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 8,
    marginBottom: 8,
  },
  entryText: {
    fontSize: 16,
    flex: 1,
  },
  deleteButton: {
    padding: 4,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
    fontStyle: 'italic',
    paddingVertical: 20,
  },
});

export default CustomEntriesManager;
