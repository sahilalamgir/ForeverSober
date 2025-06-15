import React from "react";
import { View, Modal, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { ThemedText } from "@/components/ThemedText";

interface SimpleTestModalProps {
  visible: boolean;
  onClose: () => void;
}

export const SimpleTestModal: React.FC<SimpleTestModalProps> = ({
  visible,
  onClose,
}) => {
  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ThemedText style={styles.title}>TEST MODAL WORKS!</ThemedText>
          <TouchableOpacity style={styles.button} onPress={onClose}>
            <ThemedText style={styles.buttonText}>Close</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => Alert.alert("Success", "Modal is working!")}
          >
            <ThemedText style={styles.buttonText}>Test Alert</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "#1E293B",
    padding: 30,
    borderRadius: 20,
    width: "80%",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#3B82F6",
  },
  title: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#3B82F6",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    width: "100%",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
}); 