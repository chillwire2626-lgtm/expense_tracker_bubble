import { useState, useEffect, useCallback } from 'react';
import { Storage } from '../lib/storage';

export const useCustomEntries = () => {
  const [customQuickOptions, setCustomQuickOptions] = useState<string[]>([]);
  const [customCurrencies, setCustomCurrencies] = useState<string[]>([]);
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load custom entries from storage
  const loadCustomEntries = useCallback(async () => {
    try {
      setIsLoading(true);
      const [quickOptions, currencies, categories] = await Promise.all([
        Storage.getCustomQuickOptions(),
        Storage.getCustomCurrencies(),
        Storage.getCustomCategories(),
      ]);
      
      setCustomQuickOptions(quickOptions);
      setCustomCurrencies(currencies);
      setCustomCategories(categories);
    } catch (error) {
      console.error('Error loading custom entries:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load entries on mount
  useEffect(() => {
    loadCustomEntries();
  }, [loadCustomEntries]);

  // Add custom quick option
  const addCustomQuickOption = useCallback(async (option: string) => {
    if (!option.trim() || customQuickOptions.includes(option.trim())) {
      return false;
    }
    
    const newOptions = [...customQuickOptions, option.trim()];
    setCustomQuickOptions(newOptions);
    await Storage.setCustomQuickOptions(newOptions);
    return true;
  }, [customQuickOptions]);

  // Remove custom quick option
  const removeCustomQuickOption = useCallback(async (option: string) => {
    const newOptions = customQuickOptions.filter(opt => opt !== option);
    setCustomQuickOptions(newOptions);
    await Storage.setCustomQuickOptions(newOptions);
  }, [customQuickOptions]);

  // Add custom currency
  const addCustomCurrency = useCallback(async (currency: string) => {
    if (!currency.trim() || customCurrencies.includes(currency.trim())) {
      return false;
    }
    
    const newCurrencies = [...customCurrencies, currency.trim()];
    setCustomCurrencies(newCurrencies);
    await Storage.setCustomCurrencies(newCurrencies);
    return true;
  }, [customCurrencies]);

  // Remove custom currency
  const removeCustomCurrency = useCallback(async (currency: string) => {
    const newCurrencies = customCurrencies.filter(curr => curr !== currency);
    setCustomCurrencies(newCurrencies);
    await Storage.setCustomCurrencies(newCurrencies);
  }, [customCurrencies]);

  // Add custom category
  const addCustomCategory = useCallback(async (category: string) => {
    if (!category.trim() || customCategories.includes(category.trim())) {
      return false;
    }
    
    const newCategories = [...customCategories, category.trim()];
    setCustomCategories(newCategories);
    await Storage.setCustomCategories(newCategories);
    return true;
  }, [customCategories]);

  // Remove custom category
  const removeCustomCategory = useCallback(async (category: string) => {
    const newCategories = customCategories.filter(cat => cat !== category);
    setCustomCategories(newCategories);
    await Storage.setCustomCategories(newCategories);
  }, [customCategories]);

  return {
    customQuickOptions,
    customCurrencies,
    customCategories,
    isLoading,
    addCustomQuickOption,
    removeCustomQuickOption,
    addCustomCurrency,
    removeCustomCurrency,
    addCustomCategory,
    removeCustomCategory,
    loadCustomEntries,
  };
};
