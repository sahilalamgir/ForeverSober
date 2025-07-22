import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { ThemedText } from '@/components/ThemedText';
import { OnboardingStorage, OnboardingData } from '@/lib/onboardingStorage';
import { useAlert } from '@/components/AlertProvider';

const { width, height } = Dimensions.get('window');

interface EditableField {
  key: keyof OnboardingData;
  label: string;
  value: string;
  isArray?: boolean;
}

export default function EditOnboardingScreen() {
  const router = useRouter();
  const { showAlert } = useAlert();
  const insets = useSafeAreaInsets();
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({});
  const [editableFields, setEditableFields] = useState<EditableField[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadOnboardingData();
  }, []);

  const loadOnboardingData = async () => {
    try {
      const data = await OnboardingStorage.getOnboardingData();
      setOnboardingData(data);
      
      // Convert data to editable fields
      const fields: EditableField[] = [
        // Personal Info
        { key: 'gender', label: 'Gender', value: data.gender || '' },
        { key: 'age', label: 'Age', value: data.age || '' },
        { key: 'relationshipStatus', label: 'Relationship Status', value: data.relationshipStatus || '' },
        
        // Drinking Info
        { key: 'drinksPerWeek', label: 'Drinks per Week', value: data.drinksPerWeek || '' },
        { key: 'costPerDrink', label: 'Cost per Drink', value: data.costPerDrink || '' },
        { key: 'drinkingFrequency', label: 'Drinking Frequency', value: data.drinkingFrequency || '' },
        { key: 'drinkingTriggers', label: 'Drinking Triggers', value: data.drinkingTriggers?.join(', ') || '', isArray: true },
        
        // Goals & Motivation
        { key: 'motivations', label: 'Motivations', value: data.motivations?.join(', ') || '', isArray: true },
        { key: 'concerns', label: 'Concerns', value: data.concerns?.join(', ') || '', isArray: true },
        { key: 'timeframe', label: 'Timeframe', value: data.timeframe || '' },
        
        // Support & Experience
        { key: 'previousAttempts', label: 'Previous Quit Attempts', value: data.previousAttempts || '' },
        { key: 'coping', label: 'Coping Strategies', value: data.coping?.join(', ') || '', isArray: true },
        { key: 'experience', label: 'Drinking Experience', value: data.experience || '' },
      ];
      
      // Filter out empty fields for cleaner display
      const nonEmptyFields = fields.filter(field => field.value !== '');
      setEditableFields(nonEmptyFields);
    } catch (error) {
      console.error('Error loading onboarding data:', error);
    }
  };

  const handleFieldChange = (index: number, newValue: string) => {
    const updatedFields = [...editableFields];
    updatedFields[index].value = newValue;
    setEditableFields(updatedFields);
  };

  const validateFields = () => {
    const errors: string[] = [];
    
    editableFields.forEach(field => {
      // Check for empty required fields (you can customize which fields are required)
      if (!field.value.trim()) {
        errors.push(`${field.label} cannot be empty`);
        return;
      }
      
      // Validate specific field types
      switch (field.key) {
        case 'age':
          const age = parseInt(field.value);
          if (isNaN(age) || age < 18 || age > 120) {
            errors.push('Age must be a valid number between 18 and 120');
          }
          break;
        case 'drinksPerWeek':
          const drinks = parseInt(field.value);
          if (isNaN(drinks) || drinks < 0) {
            errors.push('Drinks per week must be a valid positive number');
          }
          break;
        case 'costPerDrink':
          const cost = parseFloat(field.value);
          if (isNaN(cost) || cost < 0) {
            errors.push('Cost per drink must be a valid positive number');
          }
          break;
      }
    });
    
    return errors;
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      // Validate fields before saving
      const validationErrors = validateFields();
      if (validationErrors.length > 0) {
        showAlert({
          title: "Validation Error",
          message: validationErrors.join('\n\n'),
          type: "error",
          buttons: [{ text: "OK", style: "default" }],
        });
        return;
      }
      
      // Always allow saving (removed change detection check)
      
      // Convert fields back to onboarding data format
      const updatedData: Partial<OnboardingData> = {};
      
      editableFields.forEach(field => {
        if (field.value.trim()) {
          if (field.isArray) {
            // Convert comma-separated string back to array
            updatedData[field.key] = field.value.split(',').map(item => item.trim()).filter(item => item);
          } else {
            updatedData[field.key] = field.value.trim();
          }
        }
      });
      
      await OnboardingStorage.saveOnboardingData(updatedData);
      
      // Data saved successfully
      
      showAlert({
        title: "Success",
        message: "Your information has been updated successfully.",
        type: "success",
        buttons: [{ text: "OK", onPress: () => router.back(), style: "default" }],
      });
      
    } catch (error) {
      console.error('Error saving onboarding data:', error);
      showAlert({
        title: "Error",
        message: "Failed to save your information. Please try again.",
        type: "error",
        buttons: [{ text: "OK", style: "default" }],
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleBack = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background */}
      <LinearGradient
        colors={['#0B0D24', '#0B0D24']}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <ThemedText style={styles.headerTitle}>Edit Your Information</ThemedText>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.form}>
            {editableFields.map((field, index) => (
              <View key={field.key} style={styles.fieldContainer}>
                <ThemedText style={styles.fieldLabel}>{field.label}</ThemedText>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    value={field.value}
                    onChangeText={(text) => handleFieldChange(index, text)}
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                    placeholderTextColor="rgba(255, 255, 255, 0.4)"
                    multiline={field.isArray}
                    numberOfLines={field.isArray ? 3 : 1}
                  />
                </View>
                {field.isArray && (
                  <ThemedText style={styles.fieldHint}>
                    Separate multiple items with commas
                  </ThemedText>
                )}
              </View>
            ))}
            
            {editableFields.length === 0 && (
              <View style={styles.emptyContainer}>
                <MaterialCommunityIcons
                  name="information-outline"
                  size={48}
                  color="rgba(255, 255, 255, 0.4)"
                />
                <ThemedText style={styles.emptyText}>
                  No onboarding data found.{'\n'}Complete the onboarding process to see your information here.
                </ThemedText>
              </View>
            )}
          </View>

          {/* Save Button - Part of scrollable content at bottom */}
          <View style={styles.saveButtonContainer}>
            <TouchableOpacity
              style={[
                styles.saveButton, 
                isSaving && styles.saveButtonDisabled
              ]}
              onPress={handleSave}
              activeOpacity={0.8}
              disabled={isSaving}
            >
              <LinearGradient
                colors={
                  isSaving 
                    ? ['#4A5568', '#4A5568'] 
                    : ['#0071F7', '#0071F7']
                }
                style={styles.saveButtonGradient}
              >
                <ThemedText style={styles.saveButtonText}>
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D24',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  form: {
    gap: 24,
  },
  fieldContainer: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 16,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  inputContainer: {
    borderWidth: 2,
    borderColor: '#0071F7',
    borderRadius: 12,
    backgroundColor: 'rgba(0, 113, 247, 0.1)',
  },
  input: {
    padding: 16,
    fontSize: 16,
    fontFamily: 'Hind_400Regular',
    color: '#FFFFFF',
    minHeight: 50,
    textAlignVertical: 'top',
  },
  fieldHint: {
    fontSize: 12,
    fontFamily: 'Hind_400Regular',
    color: 'rgba(255, 255, 255, 0.6)',
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Hind_400Regular',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    lineHeight: 24,
  },
  saveButtonContainer: {
    marginTop: 40,
    paddingHorizontal: 0,
    paddingVertical: 20,
  },
  saveButton: {
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#0071F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 18,
    fontFamily: 'Hind_700Bold',
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  changesIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    gap: 6,
  },
  changesText: {
    fontSize: 12,
    fontFamily: 'Hind_400Regular',
    color: 'rgba(255, 255, 255, 0.7)',
  },
});