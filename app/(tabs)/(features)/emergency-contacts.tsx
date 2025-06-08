import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Linking,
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

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
}

interface ContactCardProps {
  contact: EmergencyContact;
  onEdit: () => void;
  onDelete: () => void;
  onCall: () => void;
  onSetPrimary: () => void;
}

const ContactCard: React.FC<ContactCardProps> = ({
  contact,
  onEdit,
  onDelete,
  onCall,
  onSetPrimary,
}) => {
  return (
    <View style={styles.contactCard}>
      <LinearGradient
        colors={[
          contact.isPrimary
            ? "rgba(16, 185, 129, 0.15)"
            : "rgba(255, 255, 255, 0.08)",
          contact.isPrimary
            ? "rgba(16, 185, 129, 0.08)"
            : "rgba(255, 255, 255, 0.04)",
        ]}
        style={styles.contactGradient}
      >
        <View style={styles.contactHeader}>
          <View style={styles.contactLeft}>
            <View
              style={[
                styles.contactIconContainer,
                contact.isPrimary && styles.primaryIconContainer,
              ]}
            >
              <MaterialCommunityIcons
                name="account-heart"
                size={22}
                color={contact.isPrimary ? "#10B981" : "#3B82F6"}
              />
            </View>
            <View style={styles.contactInfo}>
              <View style={styles.contactNameRow}>
                <ThemedText style={styles.contactName}>
                  {contact.name}
                </ThemedText>
                {contact.isPrimary && (
                  <View style={styles.primaryBadge}>
                    <ThemedText style={styles.primaryBadgeText}>
                      Primary
                    </ThemedText>
                  </View>
                )}
              </View>
              <ThemedText style={styles.contactRelationship}>
                {contact.relationship}
              </ThemedText>
              <ThemedText style={styles.contactPhone}>
                {contact.phone}
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.contactActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onCall}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="phone" size={18} color="#10B981" />
            <ThemedText style={styles.actionButtonText}>Call</ThemedText>
          </TouchableOpacity>

          {!contact.isPrimary && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={onSetPrimary}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons name="star" size={18} color="#F59E0B" />
              <ThemedText style={styles.actionButtonText}>
                Set Primary
              </ThemedText>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.actionButton}
            onPress={onEdit}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="pencil" size={18} color="#3B82F6" />
            <ThemedText style={styles.actionButtonText}>Edit</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={onDelete}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="trash-can"
              size={18}
              color="#EF4444"
            />
            <ThemedText style={styles.actionButtonText}>Delete</ThemedText>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

const CRISIS_HOTLINES = [
  {
    name: "National Suicide Prevention Lifeline",
    phone: "988",
    description: "24/7 crisis support",
    icon: "phone-alert",
  },
  {
    name: "Crisis Text Line",
    phone: "Text HOME to 741741",
    description: "Text-based crisis support",
    icon: "message-alert",
  },
  {
    name: "SAMHSA National Helpline",
    phone: "1-800-662-4357",
    description: "Substance abuse treatment referral",
    icon: "help-circle",
  },
];

export default function EmergencyContactsScreen() {
  const router = useRouter();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(
    null
  );
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relationship: "",
  });

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const savedContacts = await AsyncStorage.getItem("emergencyContacts");
      if (savedContacts) {
        setContacts(JSON.parse(savedContacts));
      }
    } catch (error) {
      console.error("Error loading contacts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveContacts = async (updatedContacts: EmergencyContact[]) => {
    try {
      await AsyncStorage.setItem(
        "emergencyContacts",
        JSON.stringify(updatedContacts)
      );
      setContacts(updatedContacts);
    } catch (error) {
      console.error("Error saving contacts:", error);
    }
  };

  const handleCallContact = (phone: string) => {
    const phoneUrl = `tel:${phone.replace(/[^0-9]/g, "")}`;
    Linking.openURL(phoneUrl).catch(() => {
      Alert.alert("Error", "Unable to make phone call");
    });
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.loadingContainer}>
          <ThemedText style={styles.loadingText}>
            Loading contacts...
          </ThemedText>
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
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/profile");
            }}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Emergency Contacts</ThemedText>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddForm(true)}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Crisis Hotlines */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Crisis Hotlines
            </ThemedText>
            <ThemedText style={styles.sectionDescription}>
              Available 24/7 for immediate support
            </ThemedText>

            {CRISIS_HOTLINES.map((hotline, index) => (
              <TouchableOpacity
                key={index}
                style={styles.hotlineCard}
                onPress={() => handleCallContact(hotline.phone)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[
                    "rgba(239, 68, 68, 0.15)",
                    "rgba(239, 68, 68, 0.08)",
                  ]}
                  style={styles.hotlineGradient}
                >
                  <View style={styles.hotlineLeft}>
                    <View style={styles.hotlineIconContainer}>
                      <MaterialCommunityIcons
                        name={hotline.icon as any}
                        size={20}
                        color="#EF4444"
                      />
                    </View>
                    <View style={styles.hotlineInfo}>
                      <ThemedText style={styles.hotlineName}>
                        {hotline.name}
                      </ThemedText>
                      <ThemedText style={styles.hotlineDescription}>
                        {hotline.description}
                      </ThemedText>
                      <ThemedText style={styles.hotlinePhone}>
                        {hotline.phone}
                      </ThemedText>
                    </View>
                  </View>
                  <MaterialCommunityIcons
                    name="phone"
                    size={20}
                    color="#EF4444"
                  />
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>

          {/* Personal Contacts */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionHeader}>
              Your Support Network
            </ThemedText>
            {contacts.length === 0 ? (
              <View style={styles.emptyState}>
                <LinearGradient
                  colors={[
                    "rgba(59, 130, 246, 0.1)",
                    "rgba(59, 130, 246, 0.05)",
                  ]}
                  style={styles.emptyStateGradient}
                >
                  <MaterialCommunityIcons
                    name="account-plus"
                    size={48}
                    color="#3B82F6"
                    style={styles.emptyStateIcon}
                  />
                  <ThemedText style={styles.emptyStateTitle}>
                    No Emergency Contacts Yet
                  </ThemedText>
                  <ThemedText style={styles.emptyStateDescription}>
                    Add trusted people who can support you during difficult
                    moments
                  </ThemedText>
                </LinearGradient>
              </View>
            ) : (
              <ThemedText style={styles.comingSoon}>
                Personal contacts feature coming soon! For now, please use the
                crisis hotlines above.
              </ThemedText>
            )}
          </View>
        </ScrollView>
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
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(59, 130, 246, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 16,
  },
  hotlineCard: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  hotlineGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.3)",
    borderRadius: 16,
  },
  hotlineLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  hotlineIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  hotlineInfo: {
    flex: 1,
  },
  hotlineName: {
    fontSize: 16,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 2,
  },
  hotlineDescription: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 4,
  },
  hotlinePhone: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#EF4444",
    fontWeight: "600",
  },
  emptyState: {
    borderRadius: 20,
    overflow: "hidden",
  },
  emptyStateGradient: {
    alignItems: "center",
    padding: 32,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 20,
  },
  emptyStateIcon: {
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  emptyStateDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 20,
  },
  comingSoon: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    textAlign: "center",
    fontStyle: "italic",
  },
  contactCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  contactGradient: {
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.2)",
    borderRadius: 16,
    padding: 16,
  },
  contactHeader: {
    marginBottom: 16,
  },
  contactLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  primaryIconContainer: {
    backgroundColor: "rgba(16, 185, 129, 0.15)",
  },
  contactInfo: {
    flex: 1,
  },
  contactNameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  contactName: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginRight: 8,
  },
  primaryBadge: {
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  primaryBadgeText: {
    fontSize: 10,
    fontFamily: "RethinkSans",
    color: "#10B981",
    fontWeight: "600",
  },
  contactRelationship: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#9CA3AF",
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontWeight: "600",
  },
  contactActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  actionButtonText: {
    fontSize: 12,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    marginLeft: 6,
  },
});
