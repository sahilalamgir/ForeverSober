import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

interface EmergencyModalProps {
  visible: boolean;
  onClose: () => void;
}

const EmergencyModal: React.FC<EmergencyModalProps> = ({
  visible,
  onClose,
}) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={styles.modalOverlay}>
      <View style={styles.emergencyModal}>
        <LinearGradient
          colors={["#1F2937", "#374151"]}
          style={styles.emergencyHeader}
        >
          <View style={styles.headerIconContainer}>
            <MaterialCommunityIcons
              name="alert-circle"
              size={28}
              color="#EF4444"
            />
          </View>
          <Text style={styles.emergencyTitle}>Need Immediate Support?</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onClose();
            }}
          >
            <MaterialCommunityIcons name="close" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </LinearGradient>

        <ScrollView style={styles.emergencyContent}>
          <Text style={styles.emergencyText}>
            If you're experiencing intense cravings or need immediate support,
            here are some resources to help you through this moment:
          </Text>

          <View style={styles.emergencyActions}>
            <TouchableOpacity style={styles.emergencyAction}>
              <LinearGradient
                colors={["rgba(16, 185, 129, 0.15)", "rgba(16, 185, 129, 0.05)"]}
                style={styles.actionGradient}
              >
                <View style={styles.actionIconContainer}>
                  <MaterialCommunityIcons name="phone" size={24} color="#10B981" />
                </View>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>SAMHSA National Helpline</Text>
                  <Text style={styles.actionSubtitle}>1-800-662-4357</Text>
                  <Text style={styles.actionDescription}>
                    Free, confidential, 24/7 treatment referral service
                  </Text>
                </View>
                <MaterialCommunityIcons 
                  name="chevron-right" 
                  size={20} 
                  color="rgba(255, 255, 255, 0.4)" 
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyAction}>
              <LinearGradient
                colors={["rgba(239, 68, 68, 0.15)", "rgba(239, 68, 68, 0.05)"]}
                style={styles.actionGradient}
              >
                <View style={styles.actionIconContainer}>
                  <MaterialCommunityIcons name="message-text" size={24} color="#EF4444" />
                </View>
                <View style={styles.actionContent}>
                  <Text style={styles.actionTitle}>Crisis Text Line</Text>
                  <Text style={styles.actionSubtitle}>Text HOME to 741741</Text>
                  <Text style={styles.actionDescription}>
                    Free crisis counseling via text message
                  </Text>
                </View>
                <MaterialCommunityIcons 
                  name="chevron-right" 
                  size={20} 
                  color="rgba(255, 255, 255, 0.4)" 
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <LinearGradient
            colors={["rgba(59, 130, 246, 0.15)", "rgba(59, 130, 246, 0.05)"]}
            style={styles.affirmationContainer}
          >
            <View style={styles.affirmationHeader}>
              <MaterialCommunityIcons name="heart" size={20} color="#3B82F6" />
              <Text style={styles.affirmationHeaderText}>Remember</Text>
            </View>
            <Text style={styles.affirmation}>
              "You are stronger than you think. This moment will pass. You've
              overcome challenges before, and you can do it again."
            </Text>
          </LinearGradient>
        </ScrollView>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emergencyModal: {
    backgroundColor: "#1F2937",
    borderRadius: 24,
    width: "100%",
    maxHeight: "85%",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  emergencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  headerIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  emergencyTitle: {
    flex: 1,
    fontSize: 22,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  emergencyContent: {
    padding: 24,
  },
  emergencyText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    lineHeight: 24,
    marginBottom: 24,
    textAlign: "center",
  },
  emergencyActions: {
    gap: 16,
    marginBottom: 24,
  },
  emergencyAction: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  actionGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    gap: 16,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "400",
    lineHeight: 20,
  },
  affirmationContainer: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  affirmationHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  affirmationHeaderText: {
    fontSize: 18,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    marginLeft: 8,
  },
  affirmation: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
  },
});

export default EmergencyModal;
