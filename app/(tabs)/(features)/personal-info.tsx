import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FloatingParticles } from "@/components/home/FloatingParticles";
import { useAuth } from "@/contexts/AuthContext";
import { useAlert } from "@/components/AlertProvider";

interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  recoveryStartDate: string;
  bio: string;
}

interface InputFieldProps {
  icon: string;
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  multiline?: boolean;
  keyboardType?: "default" | "email-address" | "phone-pad";
  editable?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  icon,
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  keyboardType = "default",
  editable = true,
}) => {
  return (
    <View style={styles.inputCard}>
      <LinearGradient
        colors={["rgba(255, 255, 255, 0.08)", "rgba(255, 255, 255, 0.04)"]}
        style={styles.inputGradient}
      >
        <View style={styles.inputHeader}>
          <View style={styles.inputIconContainer}>
            <MaterialCommunityIcons
              name={icon as any}
              size={20}
              color="#3B82F6"
            />
          </View>
          <ThemedText style={styles.inputLabel}>{label}</ThemedText>
          {!editable && (
            <MaterialCommunityIcons name="lock" size={16} color="#9CA3AF" />
          )}
        </View>
        <TextInput
          style={[
            styles.textInput,
            multiline && styles.textInputMultiline,
            !editable && styles.textInputDisabled,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#6B7280"
          multiline={multiline}
          keyboardType={keyboardType}
          editable={editable}
          selectionColor="#3B82F6"
        />
      </LinearGradient>
    </View>
  );
};

export default function PersonalInfoScreen() {
  const { user } = useAuth();
  const { showAlert } = useAlert();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [hasChanges, setHasChanges] = useState(false);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    recoveryStartDate: "",
    bio: "",
  });

  useEffect(() => {
    loadPersonalInfo();
  }, []);

  const loadPersonalInfo = async () => {
    try {
      const savedInfo = await AsyncStorage.getItem("personalInfo");
      if (savedInfo) {
        setPersonalInfo(JSON.parse(savedInfo));
      } else {
        // Set default values from auth context
        setPersonalInfo((prev) => ({
          ...prev,
          name: user?.name || "",
          email: user?.email || "",
        }));
      }
    } catch (error) {
      console.error("Error loading personal info:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const savePersonalInfo = async () => {
    try {
      await AsyncStorage.setItem("personalInfo", JSON.stringify(personalInfo));
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setHasChanges(false);
      showAlert({
        title: "Success",
        message: "Your personal information has been updated.",
        type: "success",
        buttons: [{ text: "OK", style: "default" }],
      });
    } catch (error) {
      console.error("Error saving personal info:", error);
      showAlert({
        title: "Error",
        message: "Failed to save your information. Please try again.",
        type: "error",
        buttons: [{ text: "OK", style: "default" }],
      });
    }
  };

  const handleInputChange = (field: keyof PersonalInfo, value: string) => {
    setPersonalInfo((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    if (!personalInfo.name.trim()) {
      showAlert({
        title: "Validation Error",
        message: "Name is required.",
        type: "warning",
        buttons: [{ text: "OK", style: "default" }],
      });
      return;
    }

    if (!personalInfo.email.trim()) {
      showAlert({
        title: "Validation Error",
        message: "Email is required.",
        type: "warning",
        buttons: [{ text: "OK", style: "default" }],
      });
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(personalInfo.email)) {
      showAlert({
        title: "Validation Error",
        message: "Please enter a valid email address.",
        type: "warning",
        buttons: [{ text: "OK", style: "default" }],
      });
      return;
    }

    savePersonalInfo();
  };

  const handleDiscardChanges = () => {
    showAlert({
      title: "Discard Changes",
      message: "Are you sure you want to discard your changes?",
      type: "confirm",
      buttons: [
        { text: "Cancel", style: "cancel" },
        {
          text: "Discard",
          style: "destructive",
          onPress: () => {
            loadPersonalInfo();
            setHasChanges(false);
          },
        },
      ],
    });
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>Loading...</ThemedText>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(59, 130, 246, 0.15)",
          "rgba(0, 0, 0, 0.95)",
          "rgba(59, 130, 246, 0.1)",
          "rgba(0, 0, 0, 1)",
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              if (hasChanges) {
                handleDiscardChanges();
              } else {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push("/profile");
              }
            }}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>
            Personal Information
          </ThemedText>
          {hasChanges && (
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              activeOpacity={0.7}
            >
              <ThemedText style={styles.saveButtonText}>Save</ThemedText>
            </TouchableOpacity>
          )}
          {!hasChanges && <View style={styles.saveButton} />}
        </View>

        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Description */}
            <View style={styles.descriptionCard}>
              <LinearGradient
                colors={[
                  "rgba(59, 130, 246, 0.15)",
                  "rgba(99, 102, 241, 0.12)",
                  "rgba(139, 92, 246, 0.1)",
                ]}
                style={styles.descriptionGradient}
              >
                <MaterialCommunityIcons
                  name="account-edit"
                  size={24}
                  color="#3B82F6"
                  style={styles.descriptionIcon}
                />
                <ThemedText style={styles.descriptionTitle}>
                  Your Personal Details
                </ThemedText>
                <ThemedText style={styles.descriptionText}>
                  Keep your profile information up to date. This helps us
                  personalize your recovery experience.
                </ThemedText>
              </LinearGradient>
            </View>

            {/* Basic Information */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionHeader}>
                Basic Information
              </ThemedText>

              <InputField
                icon="account"
                label="Full Name"
                value={personalInfo.name}
                onChangeText={(text) => handleInputChange("name", text)}
                placeholder="Enter your full name"
              />

              <InputField
                icon="email"
                label="Email Address"
                value={personalInfo.email}
                onChangeText={(text) => handleInputChange("email", text)}
                placeholder="Enter your email"
                keyboardType="email-address"
                editable={false}
              />

              <InputField
                icon="phone"
                label="Phone Number"
                value={personalInfo.phone}
                onChangeText={(text) => handleInputChange("phone", text)}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
              />
            </View>

            {/* Recovery Information */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionHeader}>
                Recovery Journey
              </ThemedText>

              <InputField
                icon="calendar"
                label="Date of Birth"
                value={personalInfo.dateOfBirth}
                onChangeText={(text) => handleInputChange("dateOfBirth", text)}
                placeholder="MM/DD/YYYY"
              />

              <InputField
                icon="calendar-heart"
                label="Recovery Start Date"
                value={personalInfo.recoveryStartDate}
                onChangeText={(text) =>
                  handleInputChange("recoveryStartDate", text)
                }
                placeholder="When did you start your recovery journey?"
              />

              <InputField
                icon="text"
                label="About You"
                value={personalInfo.bio}
                onChangeText={(text) => handleInputChange("bio", text)}
                placeholder="Tell us about yourself, your goals, or motivation..."
                multiline
              />
            </View>

            {/* Privacy Notice */}
            <View style={styles.privacyCard}>
              <LinearGradient
                colors={["rgba(16, 185, 129, 0.1)", "rgba(16, 185, 129, 0.05)"]}
                style={styles.privacyGradient}
              >
                <MaterialCommunityIcons
                  name="shield-check"
                  size={20}
                  color="#10B981"
                  style={styles.privacyIcon}
                />
                <ThemedText style={styles.privacyText}>
                  Your personal information is encrypted and secure. We never
                  share your data with third parties.
                </ThemedText>
              </LinearGradient>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(59, 130, 246, 0.1)",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 16,
  },
  saveButton: {
    width: 60,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#3B82F6",
    fontWeight: "600",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  descriptionCard: {
    marginBottom: 32,
    borderRadius: 20,
    overflow: "hidden",
  },
  descriptionGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
    borderRadius: 20,
    alignItems: "center",
  },
  descriptionIcon: {
    marginBottom: 12,
  },
  descriptionTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  descriptionText: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 20,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 16,
    paddingLeft: 4,
  },
  inputCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  inputGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
    padding: 16,
  },
  inputHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  inputIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    flex: 1,
  },
  textInput: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    minHeight: 50,
  },
  textInputMultiline: {
    minHeight: 100,
    textAlignVertical: "top",
    paddingTop: 14,
  },
  textInputDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    color: "#9CA3AF",
  },
  privacyCard: {
    marginTop: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  privacyGradient: {
    flexDirection: "row",
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.2)",
    borderRadius: 16,
    alignItems: "center",
  },
  privacyIcon: {
    marginRight: 12,
  },
  privacyText: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "#10B981",
    flex: 1,
    lineHeight: 18,
  },
});
