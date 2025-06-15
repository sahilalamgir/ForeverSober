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
          <ThemedText style={styles.lastUpdated}>Last updated: December 2024</ThemedText>

          <ThemedText style={styles.sectionTitle}>1. Introduction</ThemedText>
          <ThemedText style={styles.text}>
            SOBR ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>2. Information We Collect</ThemedText>
          
          <ThemedText style={styles.subsectionTitle}>Personal Information</ThemedText>
          <ThemedText style={styles.text}>
            • Account Information: Name, email address from authentication providers (Google, Apple)
            {'\n'}• Recovery Information: Sobriety start date, recovery goals, interests, and preferences
            {'\n'}• Onboarding Responses: Answers to questions about recovery motivations, challenges, and preferences
            {'\n'}• Usage Data: App interactions, feature usage, task completion status
          </ThemedText>

          <ThemedText style={styles.subsectionTitle}>Automatically Collected Information</ThemedText>
          <ThemedText style={styles.text}>
            • Device Information: Device type, operating system, app version
            {'\n'}• Log Data: Error logs, crash reports, performance data
            {'\n'}• Analytics Data: Feature usage, session duration, user engagement metrics
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>3. How We Use Your Information</ThemedText>
          <ThemedText style={styles.text}>
            We use your information to:
            {'\n'}• Provide personalized recovery support and daily tasks
            {'\n'}• Generate AI-powered content tailored to your recovery journey
            {'\n'}• Track your sobriety progress and savings calculations
            {'\n'}• Provide panic button and emergency support features
            {'\n'}• Improve app functionality and user experience
            {'\n'}• Send important notifications about your recovery journey
            {'\n'}• Process subscription payments and manage your account
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>4. Data Storage and Security</ThemedText>
          <ThemedText style={styles.text}>
            • Local Storage: Some data is stored locally on your device using encrypted storage
            {'\n'}• Cloud Storage: Account and recovery data is securely stored using Supabase with encryption
            {'\n'}• Authentication: Secure authentication through trusted providers (Clerk, Google, Apple)
            {'\n'}• Security Measures: We implement industry-standard security measures to protect your data
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>5. Third-Party Services</ThemedText>
          <ThemedText style={styles.text}>
            We integrate with the following third-party services:
            {'\n'}• Authentication: Google Sign-In, Apple Sign-In, Clerk
            {'\n'}• Database: Supabase for secure data storage
            {'\n'}• Payments: App Store and Google Play Store for subscriptions
            {'\n'}• AI Services: For generating personalized recovery content
            {'\n'}• Analytics: For improving app performance and user experience
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>6. AI and Personalization</ThemedText>
          <ThemedText style={styles.text}>
            Our AI features use your onboarding responses and app usage to:
            {'\n'}• Generate personalized daily recovery tasks
            {'\n'}• Provide relevant motivational content
            {'\n'}• Suggest appropriate resources and activities
            {'\n'}• Adapt recommendations based on your progress
            {'\n'}
            {'\n'}AI-generated content is created specifically for your recovery journey but should not replace professional medical advice.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>7. Data Sharing and Disclosure</ThemedText>
          <ThemedText style={styles.text}>
            We do not sell, trade, or rent your personal information. We may share your information only in the following circumstances:
            {'\n'}• With your explicit consent
            {'\n'}• To comply with legal obligations
            {'\n'}• To protect our rights and prevent fraud
            {'\n'}• With service providers who assist in app operation (under strict confidentiality agreements)
            {'\n'}• In case of emergency situations where disclosure may prevent harm
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>8. Your Privacy Rights</ThemedText>
          <ThemedText style={styles.text}>
            You have the right to:
            {'\n'}• Access your personal information
            {'\n'}• Correct inaccurate information
            {'\n'}• Delete your account and associated data
            {'\n'}• Opt-out of certain data collection
            {'\n'}• Request data portability
            {'\n'}• Withdraw consent for data processing
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>9. Data Retention</ThemedText>
          <ThemedText style={styles.text}>
            We retain your information for as long as necessary to provide our services and comply with legal obligations. When you delete your account, we will permanently delete your personal information within 30 days, except where retention is required by law.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>10. Children's Privacy</ThemedText>
          <ThemedText style={styles.text}>
            SOBR is not intended for use by children under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware of such collection, we will take steps to delete the information immediately.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>11. International Data Transfers</ThemedText>
          <ThemedText style={styles.text}>
            Your information may be processed and stored in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>12. Notifications and Communications</ThemedText>
          <ThemedText style={styles.text}>
            We may send you:
            {'\n'}• Recovery milestone notifications
            {'\n'}• Daily task reminders
            {'\n'}• Important account updates
            {'\n'}• Emergency support information
            {'\n'}
            {'\n'}You can control notification preferences in your device settings.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>13. Changes to This Policy</ThemedText>
          <ThemedText style={styles.text}>
            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy in the app and updating the "Last updated" date.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>14. Contact Us</ThemedText>
          <ThemedText style={styles.text}>
            If you have questions about this Privacy Policy or our data practices, please contact us through the app's support feature or at our official support channels.
          </ThemedText>

          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>
              Your privacy is important to us. We are committed to maintaining the confidentiality and security of your recovery journey data.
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