import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: 'expense_user',
  TRIPS: 'expense_trips',
  SETTINGS: 'expense_settings',
  CUSTOM_QUICK_OPTIONS: 'expense_custom_quick_options',
  CUSTOM_CURRENCIES: 'expense_custom_currencies',
  CUSTOM_CATEGORIES: 'expense_custom_categories',
} as const;

export class Storage {
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`Error getting item ${key}:`, error);
      return null;
    }
  }

  static async setItem<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting item ${key}:`, error);
      return false;
    }
  }

  static async removeItem(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing item ${key}:`, error);
      return false;
    }
  }

  static async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  // Specific methods for our app
  static async getUser() {
    return this.getItem(STORAGE_KEYS.USER);
  }

  static async setUser(user: any) {
    return this.setItem(STORAGE_KEYS.USER, user);
  }

  static async getTrips() {
    return this.getItem(STORAGE_KEYS.TRIPS);
  }

  static async setTrips(trips: any) {
    return this.setItem(STORAGE_KEYS.TRIPS, trips);
  }

  static async getSettings() {
    return this.getItem(STORAGE_KEYS.SETTINGS);
  }

  static async setSettings(settings: any) {
    return this.setItem(STORAGE_KEYS.SETTINGS, settings);
  }

  // Custom entries methods
  static async getCustomQuickOptions(): Promise<string[]> {
    const options = await this.getItem<string[]>(STORAGE_KEYS.CUSTOM_QUICK_OPTIONS);
    return options || [];
  }

  static async setCustomQuickOptions(options: string[]) {
    return this.setItem(STORAGE_KEYS.CUSTOM_QUICK_OPTIONS, options);
  }

  static async getCustomCurrencies(): Promise<string[]> {
    const currencies = await this.getItem<string[]>(STORAGE_KEYS.CUSTOM_CURRENCIES);
    return currencies || [];
  }

  static async setCustomCurrencies(currencies: string[]) {
    return this.setItem(STORAGE_KEYS.CUSTOM_CURRENCIES, currencies);
  }

  static async getCustomCategories(): Promise<string[]> {
    const categories = await this.getItem<string[]>(STORAGE_KEYS.CUSTOM_CATEGORIES);
    return categories || [];
  }

  static async setCustomCategories(categories: string[]) {
    return this.setItem(STORAGE_KEYS.CUSTOM_CATEGORIES, categories);
  }
}
