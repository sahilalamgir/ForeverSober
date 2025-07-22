import AsyncStorage from '@react-native-async-storage/async-storage';

export interface OnboardingData {
  // Personal Info
  gender?: string;
  age?: string;
  relationshipStatus?: string;
  
  // Drinking Info
  drinksPerWeek?: string;
  costPerDrink?: string;
  drinkingFrequency?: string;
  drinkingTriggers?: string[];
  drinkingReasons?: string[];
  
  // Goals & Motivation
  sobrietyGoals?: string[];
  motivations?: string[];
  concerns?: string[];
  timeframe?: string;
  
  // Support & Challenges
  supportSystem?: string[];
  challenges?: string[];
  previousAttempts?: string;
  coping?: string[];
  
  // Interests & Preferences
  interests?: string[];
  hobbies?: string[];
  healthGoals?: string[];
  preferences?: string[];
  
  // Additional Info
  experience?: string;
  additionalInfo?: string;
  medicalConditions?: string[];
  exercisePreference?: string;
  stressManagement?: string[];
}

const ONBOARDING_DATA_KEY = 'onboarding_data';

export class OnboardingStorage {
  // Get all onboarding data
  static async getOnboardingData(): Promise<OnboardingData> {
    try {
      const data = await AsyncStorage.getItem(ONBOARDING_DATA_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Error getting onboarding data:', error);
      return {};
    }
  }

  // Save specific field to onboarding data
  static async saveOnboardingField(field: keyof OnboardingData, value: any): Promise<void> {
    try {
      const existingData = await this.getOnboardingData();
      const updatedData = { ...existingData, [field]: value };
      await AsyncStorage.setItem(ONBOARDING_DATA_KEY, JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error saving onboarding field:', error);
    }
  }

  // Save multiple fields at once
  static async saveOnboardingData(data: Partial<OnboardingData>): Promise<void> {
    try {
      const existingData = await this.getOnboardingData();
      const updatedData = { ...existingData, ...data };
      await AsyncStorage.setItem(ONBOARDING_DATA_KEY, JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error saving onboarding data:', error);
    }
  }

  // Clear all onboarding data
  static async clearOnboardingData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ONBOARDING_DATA_KEY);
    } catch (error) {
      console.error('Error clearing onboarding data:', error);
    }
  }

  // Get specific field from onboarding data
  static async getOnboardingField(field: keyof OnboardingData): Promise<any> {
    try {
      const data = await this.getOnboardingData();
      return data[field];
    } catch (error) {
      console.error('Error getting onboarding field:', error);
      return null;
    }
  }

  // Get formatted data for display
  static async getFormattedData(): Promise<{ [category: string]: string[] }> {
    try {
      const data = await this.getOnboardingData();
      const formattedData: { [category: string]: string[] } = {};
      
      // Personal Info
      const personalInfo = [];
      if (data.gender) personalInfo.push(`Gender: ${data.gender}`);
      if (data.age) personalInfo.push(`Age: ${data.age}`);
      if (data.relationshipStatus) personalInfo.push(`Relationship: ${data.relationshipStatus}`);
      if (personalInfo.length) formattedData['Personal Information'] = personalInfo;
      
      // Drinking Info
      const drinkingInfo = [];
      if (data.drinksPerWeek) drinkingInfo.push(`Drinks per week: ${data.drinksPerWeek}`);
      if (data.costPerDrink) drinkingInfo.push(`Cost per drink: $${data.costPerDrink}`);
      if (data.drinkingFrequency) drinkingInfo.push(`Frequency: ${data.drinkingFrequency}`);
      if (data.drinkingTriggers?.length) drinkingInfo.push(`Triggers: ${data.drinkingTriggers.join(', ')}`);
      if (data.drinkingReasons?.length) drinkingInfo.push(`Reasons: ${data.drinkingReasons.join(', ')}`);
      if (drinkingInfo.length) formattedData['Drinking Information'] = drinkingInfo;
      
      // Goals & Motivation
      const goals = [];
      if (data.sobrietyGoals?.length) goals.push(`Goals: ${data.sobrietyGoals.join(', ')}`);
      if (data.motivations?.length) goals.push(`Motivations: ${data.motivations.join(', ')}`);
      if (data.concerns?.length) goals.push(`Concerns: ${data.concerns.join(', ')}`);
      if (data.timeframe) goals.push(`Timeframe: ${data.timeframe}`);
      if (goals.length) formattedData['Goals & Motivation'] = goals;
      
      // Support & Challenges
      const support = [];
      if (data.supportSystem?.length) support.push(`Support: ${data.supportSystem.join(', ')}`);
      if (data.challenges?.length) support.push(`Challenges: ${data.challenges.join(', ')}`);
      if (data.previousAttempts) support.push(`Previous attempts: ${data.previousAttempts}`);
      if (data.coping?.length) support.push(`Coping strategies: ${data.coping.join(', ')}`);
      if (support.length) formattedData['Support & Challenges'] = support;
      
      // Interests & Preferences
      const interests = [];
      if (data.interests?.length) interests.push(`Interests: ${data.interests.join(', ')}`);
      if (data.hobbies?.length) interests.push(`Hobbies: ${data.hobbies.join(', ')}`);
      if (data.healthGoals?.length) interests.push(`Health goals: ${data.healthGoals.join(', ')}`);
      if (data.preferences?.length) interests.push(`Preferences: ${data.preferences.join(', ')}`);
      if (data.exercisePreference) interests.push(`Exercise: ${data.exercisePreference}`);
      if (data.stressManagement?.length) interests.push(`Stress management: ${data.stressManagement.join(', ')}`);
      if (interests.length) formattedData['Interests & Preferences'] = interests;
      
      // Additional Info
      const additional = [];
      if (data.experience) additional.push(`Experience: ${data.experience}`);
      if (data.additionalInfo) additional.push(`Additional info: ${data.additionalInfo}`);
      if (data.medicalConditions?.length) additional.push(`Medical conditions: ${data.medicalConditions.join(', ')}`);
      if (additional.length) formattedData['Additional Information'] = additional;
      
      return formattedData;
    } catch (error) {
      console.error('Error getting formatted data:', error);
      return {};
    }
  }
  
  // Legacy method for backward compatibility
  static async getFormattedInterests(): Promise<string[]> {
    const formattedData = await this.getFormattedData();
    const allItems: string[] = [];
    Object.values(formattedData).forEach(items => allItems.push(...items));
    return allItems;
  }
}