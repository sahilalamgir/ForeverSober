import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import * as Haptics from 'expo-haptics';

export function HapticTab(props: BottomTabBarButtonProps) {
  const getTabName = () => {
    // Extract tab name from the route
    if (props.accessibilityLabel) {
      return props.accessibilityLabel.toLowerCase();
    }
    return '';
  };

  const handlePress = (ev: any) => {
    const tabName = getTabName();
    
    // Add stronger vibration for Home and Notes tabs
    if (tabName === 'home' || tabName === 'notes') {
      if (process.env.EXPO_OS === 'ios') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else {
        // For Android, use a pattern vibration
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
    } else {
      // Light vibration for other tabs
      if (process.env.EXPO_OS === 'ios') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
    
    props.onPressIn?.(ev);
  };

  return (
    <PlatformPressable
      {...props}
      onPressIn={handlePress}
    />
  );
}
