import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
} from "react-native";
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
        <View style={styles.emergencyHeader}>
          <MaterialCommunityIcons
            name="alert-circle"
            size={24}
            color="#EF4444"
          />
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
        </View>
        <ScrollView style={styles.emergencyContent}>
          <Text style={styles.emergencyText}>
            If you're experiencing intense cravings or need immediate support,
            here are some resources:
          </Text>

          <View style={styles.emergencyActions}>
            <TouchableOpacity style={styles.emergencyAction}>
              <MaterialCommunityIcons name="phone" size={20} color="#10B981" />
              <Text style={styles.emergencyActionText}>
                Call SAMHSA Helpline: 1-800-662-4357
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyAction}>
              <MaterialCommunityIcons name="web" size={20} color="#3B82F6" />
              <Text style={styles.emergencyActionText}>
                Visit AA Online Meetings
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.emergencyAction}>
              <MaterialCommunityIcons name="heart" size={20} color="#EF4444" />
              <Text style={styles.emergencyActionText}>
                Crisis Text Line: Text HOME to 741741
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.affirmation}>
            "You are stronger than you think. This moment will pass. You've
            overcome challenges before, and you can do it again."
          </Text>
        </ScrollView>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emergencyModal: {
    backgroundColor: "#1F2937",
    borderRadius: 20,
    width: "100%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  emergencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  emergencyTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "bold",
    marginLeft: 12,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  emergencyContent: {
    padding: 20,
  },
  emergencyText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#E5E7EB",
    lineHeight: 24,
    marginBottom: 20,
  },
  emergencyActions: {
    gap: 12,
    marginBottom: 20,
  },
  emergencyAction: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  emergencyActionText: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
  },
  affirmation: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#3B82F6",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 24,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 12,
    padding: 16,
  },
});

export default EmergencyModal;
