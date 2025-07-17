import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StatusBar } from 'expo-status-bar';

export default function PrivacyPolicyScreen() {
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000000' }]} />
      <LinearGradient
        colors={[
          'rgba(59, 130, 246, 0.08)',
          'rgba(0, 0, 0, 0.95)',
          'rgba(59, 130, 246, 0.05)',
          'rgba(0, 0, 0, 1)'
        ]}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#3B82F6" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Privacy Policy</ThemedText>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <ThemedText style={styles.lastUpdated}>Last updated: June 2025</ThemedText>

          <ThemedText style={styles.sectionTitle}>1. Introduction</ThemedText>
          <ThemedText style={styles.text}>
            At ForeverSober, we respect your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard data when you use our mobile application designed to support individuals in achieving and maintaining sobriety.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>2. Information We Collect</ThemedText>
          
          <ThemedText style={styles.subsectionTitle}>Personal Information You Provide</ThemedText>
          <ThemedText style={styles.text}>
            We may collect the following information during your use of the app:
            {'\n\n'}• Account Information: Such as your name and email address used for login
            {'\n'}• Recovery Profile: Sobriety start date, recovery goals, and personal motivations
            {'\n'}• Onboarding Responses: Answers provided during app setup to help tailor support
            {'\n'}• App Activity: Interactions within the app, including completed tasks and features used
          </ThemedText>

          <ThemedText style={styles.subsectionTitle}>Automatically Collected Information</ThemedText>
          <ThemedText style={styles.text}>
            We also gather limited technical data to ensure smooth functionality and improve the experience:
            {'\n\n'}• Device and App Metadata: Device type, operating system, app version
            {'\n'}• Engagement Trends: General statistics like feature usage and session durations
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>3. How We Use Your Information</ThemedText>
          <ThemedText style={styles.text}>
            Your information is used solely to personalize your experience and support your recovery journey. Specifically, we may:
            {'\n\n'}• Generate daily recovery tasks and motivational content
            {'\n'}• Provide personalized suggestions and feedback based on your onboarding input
            {'\n'}• Help track progress and engagement
            {'\n'}• Improve application design and functionality
            {'\n\n'}All onboarding responses and related inputs are processed only at the time of API requests. No data is stored on external servers—your information is never saved remotely or retained beyond what is necessary for real-time feature delivery.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>4. Data Storage and Security</ThemedText>
          <ThemedText style={styles.text}>
            ForeverSober does not store any personal data on external servers. Your data remains on your device and is only transmitted briefly when required for generating personalized content via secure API calls. These interactions are encrypted during transmission and are not saved afterward.
            {'\n\n'}We follow modern best practices to protect your information during these brief exchanges. However, no method of digital transmission or storage is completely secure. While we strive to maintain a high standard of privacy and security, we cannot guarantee absolute protection against all potential threats.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>5. AI Personalization</ThemedText>
          <ThemedText style={styles.text}>
            ForeverSober uses artificial intelligence to enhance your experience by:
            {'\n\n'}• Creating daily tasks aligned with your goals and progress
            {'\n'}• Delivering motivational messages based on your input
            {'\n'}• Adapting recommendations over time to support long-term recovery
            {'\n\n'}AI-generated responses are tailored to your current state and context. However, this content is intended for support purposes only and should not replace professional medical or mental health advice.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>6. Data Sharing and Disclosure</ThemedText>
          <ThemedText style={styles.text}>
            We do not sell, rent, or trade your personal information under any circumstances. Data may only be disclosed under the following limited conditions:
            {'\n\n'}• With your explicit, informed consent
            {'\n'}• To comply with applicable legal requirements or court orders
            {'\n'}• To prevent misuse, fraud, or harm to users
            {'\n'}• With trusted partners strictly for operating core app features, under confidentiality obligations
            {'\n'}• In urgent situations where disclosure is necessary to prevent imminent harm
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>7. Your Privacy Rights</ThemedText>
          <ThemedText style={styles.text}>
            As a user, you have the right to:
            {'\n\n'}• Access your personal data
            {'\n'}• Request corrections to inaccurate data
            {'\n'}• Delete your account and all associated information
            {'\n'}• Withdraw consent to optional data use features
            {'\n'}• Request a portable copy of the information you have provided
            {'\n\n'}We are committed to supporting these rights and will respond to any related requests in a timely and respectful manner.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>8. Data Retention</ThemedText>
          <ThemedText style={styles.text}>
            ForeverSober does not store personal data on external systems. All API-related data is processed in real time and discarded after the request is completed. If you delete your account or uninstall the app, all your data is removed from your device and is no longer accessible to us.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>9. Children's Privacy</ThemedText>
          <ThemedText style={styles.text}>
            ForeverSober is not intended for individuals under the age of 18. We do not knowingly collect or process any personal information from minors. If we become aware of such data, it will be promptly deleted.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>10. International Use</ThemedText>
          <ThemedText style={styles.text}>
            Your data may be transmitted to secure servers outside of your country only during live API requests. We take steps to ensure that all transmissions follow data protection standards appropriate for international use.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>11. Notifications and Communication</ThemedText>
          <ThemedText style={styles.text}>
            We may contact you to support your recovery journey through:
            {'\n\n'}• Milestone achievements
            {'\n'}• Daily task reminders
            {'\n'}• Account notifications
            {'\n'}• Safety and support communications
            {'\n\n'}Notification preferences can be managed through your device settings at any time.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>12. Changes to This Policy</ThemedText>
          <ThemedText style={styles.text}>
            This Privacy Policy may be updated to reflect app improvements, legal changes, or new features. All updates will be posted in the application, and the "Last Updated" date will be amended accordingly. Significant changes will be clearly communicated to users.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>13. Limitation of Liability</ThemedText>
          <ThemedText style={styles.text}>
            Although we are committed to protecting your data and follow industry best practices, you acknowledge and agree that ForeverSober cannot be held liable for any unauthorized access, data loss, or other unforeseen circumstances related to your use of the app. You accept that use of the app is at your own discretion and risk.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>14. Contact Us</ThemedText>
          <ThemedText style={styles.text}>
            If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us at:
            {'\n\n'}📧 getsobrapp@gmail.com
            {'\n\n'}We are here to support you on your recovery journey.
          </ThemedText>

          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>
              Your trust is deeply valued. ForeverSober is committed to respecting your privacy and helping you take back control—one day at a time.
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.2)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Geologica',
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  lastUpdated: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#9CA3AF',
    marginBottom: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Geologica',
    color: '#3B82F6',
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },
  subsectionTitle: {
    fontSize: 16,
    fontFamily: 'Geologica',
    color: '#60A5FA',
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    fontFamily: 'RethinkSans',
    color: '#E5E7EB',
    lineHeight: 24,
    marginBottom: 16,
  },
  footer: {
    marginTop: 32,
    padding: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  footerText: {
    fontSize: 14,
    fontFamily: 'RethinkSans',
    color: '#93C5FD',
    textAlign: 'center',
    lineHeight: 20,
  },
}); 