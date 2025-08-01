import React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface DrinksInputProps {
  drinksToday: number;
  isToday: boolean;
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onDrinksChange: (drinks: number) => void;
}

const DrinksInput: React.FC<DrinksInputProps> = ({
  drinksToday,
  isToday,
  fadeAnim,
  slideAnim,
  onDrinksChange,
}) => {
  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <LinearGradient
        colors={["rgba(245, 158, 11, 0.08)", "rgba(245, 158, 11, 0.03)"]}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons 
            name="glass-cocktail" 
            size={20} 
            color="#F59E0B" 
            style={styles.icon}
          />
          <Text style={styles.title}>
            {isToday ? "Drinks consumed today" : "Drinks consumed that day"}
          </Text>
        </View>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={[
              styles.input,
              !isToday && styles.inputDisabled
            ]}
            value={drinksToday.toString()}
            onChangeText={(text) => {
              if (isToday) {
                const num = parseInt(text) || 0;
                onDrinksChange(Math.max(0, num));
              }
            }}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor="rgba(255, 255, 255, 0.4)"
            editable={isToday}
            maxLength={2}
          />
          <Text style={styles.label}>drinks</Text>
        </View>
        
        <Text style={styles.description}>
          Enter the number of alcoholic drinks you had today
        </Text>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.15)",
  },
  gradient: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  icon: {
    opacity: 0.8,
  },
  title: {
    fontSize: 18,
    fontFamily: "RethinkSans",
    color: "#FFFFFF",
    fontWeight: "600",
    flex: 1,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    gap: 12,
  },
  input: {
    backgroundColor: "rgba(245, 158, 11, 0.15)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.25)",
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 32,
    fontFamily: "Geologica",
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    minWidth: 80,
  },
  inputDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderColor: "rgba(255, 255, 255, 0.1)",
    color: "rgba(255, 255, 255, 0.6)",
  },
  label: {
    fontSize: 16,
    fontFamily: "RethinkSans",
    color: "#F59E0B",
    fontWeight: "500",
  },
  description: {
    fontSize: 13,
    fontFamily: "RethinkSans",
    color: "rgba(255, 255, 255, 0.6)",
    textAlign: "center",
    lineHeight: 18,
  },
});

export default DrinksInput;