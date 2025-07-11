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

export default function TermsOfServiceScreen() {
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
          <ThemedText style={styles.headerTitle}>Terms of Service</ThemedText>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <ThemedText style={styles.lastUpdated}>Last updated: June 2025</ThemedText>

          <ThemedText style={styles.sectionTitle}>1. Acceptance of Terms</ThemedText>
          <ThemedText style={styles.text}>
            By downloading, installing, or using the SOBR mobile application ("App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do not use the App.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>2. Description of Service</ThemedText>
          <ThemedText style={styles.text}>
            SOBR is a recovery companion application designed to support individuals on their journey to sobriety. The App provides personalized daily tasks, sobriety tracking, savings calculations, panic support features, and AI-powered content to assist in addiction recovery.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>3. Medical Disclaimer</ThemedText>
          <ThemedText style={styles.text}>
            SOBR IS NOT A SUBSTITUTE FOR PROFESSIONAL MEDICAL TREATMENT, DIAGNOSIS, THERAPY, OR CLINICAL CARE. The App is designed solely for informational and motivational purposes to support users in their sobriety journey.
            {'\n\n'}You understand and agree that use of this App does not constitute medical or mental health advice and that any decisions regarding treatment, recovery, or health must be made in consultation with a licensed healthcare provider.
            {'\n\n'}SOBR does not assume responsibility or liability for any physical, mental, emotional, or situational consequences that may arise from reliance on the content, features, or tools provided in the App. Use of the App is at your own risk.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>4. User Responsibilities</ThemedText>
          <ThemedText style={styles.text}>
            You are responsible for:
            {'\n'}• Providing accurate information during onboarding
            {'\n'}• Using the App in accordance with these Terms
            {'\n'}• Maintaining the confidentiality of your account
            {'\n'}• Seeking professional help when needed
            {'\n'}• Not relying solely on the App for recovery support
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>5. Subscription and Payment</ThemedText>
          <ThemedText style={styles.text}>
            SOBR offers premium features through paid subscriptions. Subscriptions are processed through the App Store or Google Play Store. You may cancel your subscription at any time through your device's settings. Refunds are handled according to the respective app store's policies.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>6. AI-Generated Content</ThemedText>
          <ThemedText style={styles.text}>
            The App uses artificial intelligence to generate personalized daily tasks and content. While we strive for accuracy and relevance, AI-generated content should not be considered professional advice. Always use your judgment and consult professionals when needed.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>7. Data Collection and Use</ThemedText>
          <ThemedText style={styles.text}>
            We collect and process personal information as described in our Privacy Policy. By using the App, you consent to such collection and use. We are committed to protecting your privacy and maintaining the confidentiality of your recovery journey.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>8. Prohibited Uses</ThemedText>
          <ThemedText style={styles.text}>
            You may not use the App to:
            {'\n'}• Violate any laws or regulations
            {'\n'}• Share harmful or misleading content
            {'\n'}• Attempt to reverse engineer the App
            {'\n'}• Use the App for commercial purposes without permission
            {'\n'}• Interfere with the App's functionality
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>9. Privacy and Security</ThemedText>
          <ThemedText style={styles.text}>
            We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure. You acknowledge that you provide personal information at your own risk.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>10. Limitation of Liability</ThemedText>
          <ThemedText style={styles.text}>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, SOBR SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE APP, INCLUDING BUT NOT LIMITED TO RELAPSE, PERSONAL INJURY, EMOTIONAL DISTRESS, LOST PROFITS, OR DATA LOSS.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>11. Modifications to Terms</ThemedText>
          <ThemedText style={styles.text}>
            We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms in the App. Your continued use of the App after such modifications constitutes acceptance of the updated Terms.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>12. Termination</ThemedText>
          <ThemedText style={styles.text}>
            We may terminate or suspend your access to the App immediately, without prior notice, for any breach of these Terms. Upon termination, your right to use the App will cease immediately.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>13. Governing Law</ThemedText>
          <ThemedText style={styles.text}>
            These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which our company is incorporated, without regard to conflict of law principles.
          </ThemedText>

          <ThemedText style={styles.sectionTitle}>14. Contact Information</ThemedText>
          <ThemedText style={styles.text}>
            If you have any questions about these Terms, please contact us through the App's support feature or via email at:
            {'\n'}📧 getsobrapp@gmail.com
          </ThemedText>

          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>
              Acknowledgment
              {'\n\n'}By using SOBR, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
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