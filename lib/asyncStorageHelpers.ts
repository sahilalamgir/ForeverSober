import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_DATA_KEY = 'onboardingAnswers';

export const saveOnboardingField = async (field: string, value: any): Promise<void> => {
  try {
    // Get existing data
    const existingDataString = await AsyncStorage.getItem(ONBOARDING_DATA_KEY);
    const existingData = existingDataString ? JSON.parse(existingDataString) : {};
    
    // Update with new field
    const updatedData = { ...existingData, [field]: value };
    
    // Save back to AsyncStorage
    await AsyncStorage.setItem(ONBOARDING_DATA_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Error saving onboarding field:', error);
  }
};

export const saveOnboardingData = async (data: { [key: string]: any }): Promise<void> => {
  try {
    // Get existing data
    const existingDataString = await AsyncStorage.getItem(ONBOARDING_DATA_KEY);
    const existingData = existingDataString ? JSON.parse(existingDataString) : {};
    
    // Merge with new data
    const updatedData = { ...existingData, ...data };
    
    // Save back to AsyncStorage
    await AsyncStorage.setItem(ONBOARDING_DATA_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Error saving onboarding data:', error);
  }
};