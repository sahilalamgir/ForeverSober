import React, { createContext, useContext, useState, ReactNode } from "react";
import { CustomAlert, CustomAlertProps, AlertButton } from "./CustomAlert";

interface AlertContextType {
  showAlert: (config: Omit<CustomAlertProps, "visible" | "onClose">) => void;
  hideAlert: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

interface AlertProviderProps {
  children: ReactNode;
}

export const AlertProvider: React.FC<AlertProviderProps> = ({ children }) => {
  const [alertConfig, setAlertConfig] = useState<CustomAlertProps | null>(null);

  const showAlert = (config: Omit<CustomAlertProps, "visible" | "onClose">) => {
    setAlertConfig({
      ...config,
      visible: true,
      onClose: () => setAlertConfig(null),
    });
  };

  const hideAlert = () => {
    setAlertConfig(null);
  };

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert }}>
      {children}
      {alertConfig && <CustomAlert {...alertConfig} />}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (context === undefined) {
    throw new Error("useAlert must be used within an AlertProvider");
  }
  return context;
};

// Utility function to replace Alert.alert with custom alerts
export const showAlert = (
  title: string,
  message?: string,
  buttons?: AlertButton[],
  type?: "success" | "error" | "warning" | "info" | "confirm"
) => {
  // This function would need access to the global context
  // For now, we'll provide instructions on how to use the hook
  console.warn(
    "Use the useAlert hook instead: const { showAlert } = useAlert(); showAlert({ title, message, buttons, type });"
  );
}; 