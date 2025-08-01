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
import { useAlert } from '@/components/AlertProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

interface EditableField {
  key: string;
  label: string;
  value: string;
  type: 'text' | 'select';
  options?: string[];
}

export default function EditOnboardingScreen() {
  const router = useRouter();
  const { showAlert, hideAlert } = useAlert();
  const insets = useSafeAreaInsets();
  const [onboardingData, setOnboardingData] = useState<any>({});
  const [editableFields, setEditableFields] = useState<EditableField[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadOnboardingData();
  }, []);

  const loadOnboardingData = async () => {
    try {
      const data = await AsyncStorage.getItem('onboardingAnswers');
      const parsedData = data ? JSON.parse(data) : {};
      setOnboardingData(parsedData);
      
      // Convert data to editable fields - ONLY questions from actual routing flow
      const fields: EditableField[] = [
        // Question 1: Gender
        { 
          key: 'gender', 
          label: "What's your gender?", 
          value: parsedData.gender || '', 
          type: 'select',
          options: ["Male", "Female", "Other", "Prefer not to say"]
        },
        
        // Question 2: Age
        { 
          key: 'age', 
          label: "What's your age?", 
          value: parsedData.age || '', 
          type: 'text'
        },
        
        // Question 3: Relationship Status
        { 
          key: 'relationshipStatus', 
          label: 'Current relationship status?', 
          value: parsedData.relationshipStatus || '', 
          type: 'select',
          options: ["Married", "In a relationship", "Single"]
        },
        
        // Question 4: Environment/Living Setting
        { 
          key: 'preferences', 
          label: 'Which setting best describes where you live?', 
          value: parsedData.preferences || '', 
          type: 'select',
          options: ["Country", "Suburbs", "City"]
        },
        
        // Question 5: Main Motivation (single select)
        { 
          key: 'motivations', 
          label: 'What is your main motivation for sobriety?', 
          value: parsedData.motivations || '', 
          type: 'select',
          options: ["Better health and sleep", "Improve relationships", "Achieve career goals", "Save money", "Lose weight"]
        },
        
        // Question 6: Biggest Challenge (single select)
        { 
          key: 'challenges', 
          label: 'What is your biggest challenge in quitting?', 
          value: parsedData.challenges || '', 
          type: 'select',
          options: ["Withdrawal symptoms", "Social pressure", "Cravings", "Lack of support", "Breaking habits"]
        },
        
        // Question 7: Coping Methods (single select)
        { 
          key: 'coping', 
          label: 'How do you cope with stress?', 
          value: parsedData.coping || '', 
          type: 'select',
          options: ["Exercise", "Meditation", "Talking to others", "Drinking (what I want to change)", "I don't have healthy coping methods"]
        },
        
        // Question 8: Biggest Fear (single select)
        { 
          key: 'concerns', 
          label: "What's your biggest fear about quitting?", 
          value: parsedData.concerns || '', 
          type: 'select',
          options: ["Social isolation", "Not being able to cope", "Relapsing", "Missing out on fun", "Facing my problems"]
        },
        
        // Question 9: Drinking Duration
        { 
          key: 'experience', 
          label: "How long have you been drinking regularly?", 
          value: parsedData.experience || '', 
          type: 'select',
          options: ["Less than a year", "1-3 years", "3-5 years", "5-10 years", "More than 10 years"]
        },
        
        // Question 10: Drinking Frequency
        { 
          key: 'drinkingFrequency', 
          label: "How often do you typically drink?", 
          value: parsedData.drinkingFrequency || '', 
          type: 'select',
          options: ["Daily", "Several times a week", "Once a week", "A few times a month", "Occasionally"]
        },
        
        // Question 11: Drinking Triggers
        { 
          key: 'drinkingTriggers', 
          label: "What usually triggers your drinking?", 
          value: parsedData.drinkingTriggers || '', 
          type: 'select',
          options: ["Stress or anxiety", "Social situations", "Boredom", "Depression or sadness", "After work or weekends"]
        },
        
        // Question 12: Previous Quit Attempts (single select)
        { 
          key: 'previousAttempts', 
          label: 'Have you tried to quit drinking before?', 
          value: parsedData.previousAttempts || '', 
          type: 'select',
          options: ["Never tried to quit", "Tried once, didn't work", "Tried a few times", "Many attempts", "Successfully quit for a while"]
        },
      ];
      
      setEditableFields(fields);
    } catch (error) {
      console.error('Error loading onboarding data:', error);
    }
  };

  const handleFieldChange = (index: number, newValue: string) => {
    const updatedFields = [...editableFields];
    updatedFields[index].value = newValue;
    setEditableFields(updatedFields);
  };

  const handleSelectOption = async (fieldIndex: number, option: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const updatedFields = [...editableFields];
    const field = updatedFields[fieldIndex];
    
    // Handle single select only
    field.value = option;
    
    setEditableFields(updatedFields);
  };

  const validateFields = () => {
    const errors: string[] = [];
    
    editableFields.forEach(field => {
      // Only validate fields that have values (most fields are optional)
      if (field.value.trim()) {
        // Validate specific field types
        switch (field.key) {
          case 'age':
            const age = parseInt(field.value);
            if (isNaN(age) || age < 18 || age > 120) {
              errors.push('Age must be a valid number between 18 and 120');
            }
            break;
        }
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
      
      // Convert fields back to simple object format
      const updatedData: any = {};
      
      editableFields.forEach(field => {
        if (field.value.trim()) {
          // All fields are now single-select or text, so just save as string
          updatedData[field.key] = field.value.trim();
        }
      });
      
      // Save to AsyncStorage directly
      await AsyncStorage.setItem('onboardingAnswers', JSON.stringify(updatedData));
      
      console.log('Saved onboarding data to AsyncStorage');
      
      // Data saved successfully
      setIsSaving(false);
      
      showAlert({
        title: "Success",
        message: "Your information has been updated successfully.",
        type: "success",
        buttons: [{ 
          text: "OK", 
          onPress: () => {
            console.log('Alert OK pressed, navigating back');
            // Ensure alert is dismissed before navigation
            hideAlert?.();
            setTimeout(() => {
              router.back();
            }, 100);
          }, 
          style: "default" 
        }],
      });
      
    } catch (error) {
      console.error('Error saving onboarding data:', error);
      setIsSaving(false);
      showAlert({
        title: "Error",
        message: "Failed to save your information. Please try again.",
        type: "error",
        buttons: [{ text: "OK", style: "default" }],
      });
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
                
                {field.type === 'text' && (
                  <View style={styles.inputContainer}>
                    <TextInput
                      style={styles.input}
                      value={field.value}
                      onChangeText={(text) => handleFieldChange(index, text)}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      placeholderTextColor="rgba(255, 255, 255, 0.4)"
                      keyboardType={field.key === 'age' ? 'numeric' : 'default'}
                    />
                  </View>
                )}

                {field.type === 'select' && (
                  <View style={styles.optionsContainer}>
                    {field.options?.map((option) => (
                      <TouchableOpacity
                        key={option}
                        style={[
                          styles.optionButton,
                          field.value === option && styles.optionButtonSelected
                        ]}
                        onPress={() => handleSelectOption(index, option)}
                        activeOpacity={0.8}
                      >
                        <View style={[
                          styles.optionRadio,
                          field.value === option && styles.optionRadioSelected
                        ]}>
                          {field.value === option && (
                            <View style={styles.optionRadioInner} />
                          )}
                        </View>
                        <ThemedText style={[
                          styles.optionText,
                          field.value === option && styles.optionTextSelected
                        ]}>
                          {option}
                        </ThemedText>
                      </TouchableOpacity>
                    ))}
                  </View>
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
    marginTop: 8,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(0, 113, 247, 0.3)',
    backgroundColor: 'rgba(0, 113, 247, 0.05)',
    gap: 12,
  },
  optionButtonSelected: {
    borderColor: '#0071F7',
    backgroundColor: 'rgba(0, 113, 247, 0.15)',
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionRadioSelected: {
    borderColor: '#0071F7',
  },
  optionRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0071F7',
  },
  optionCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionCheckboxSelected: {
    borderColor: '#0071F7',
    backgroundColor: '#0071F7',
  },
  optionText: {
    fontSize: 16,
    fontFamily: 'Hind_400Regular',
    color: 'rgba(255, 255, 255, 0.8)',
    flex: 1,
  },
  optionTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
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