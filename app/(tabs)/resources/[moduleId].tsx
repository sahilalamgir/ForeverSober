import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemedView } from '@/components/ThemedView';
import { FloatingParticles } from '@/components/home/FloatingParticles';
import { resourcesData } from '@/constants/resourcesData';
import { ResourceModule } from '@/types/resources';
import { useResourceContent, useResourceMemoryManagement } from '@/hooks/useResourceContent';
import { OptimizedMarkdownWithMetrics } from '@/components/OptimizedMarkdown';

// Memoized components for better performance
const MemoizedHeader = memo(({ 
  module, 
  onBackPress 
}: { 
  module: ResourceModule; 
  onBackPress: () => void; 
}) => (
  <View style={styles.header}>
    <TouchableOpacity
      style={styles.backButton}
      onPress={onBackPress}
    >
      <View style={styles.backButtonInner}>
        <Ionicons name="arrow-back" size={22} color="#3B82F6" />
      </View>
    </TouchableOpacity>
    
    <View style={styles.headerContent}>
      <View style={styles.moduleIconContainer}>
        <LinearGradient
          colors={['rgba(59, 130, 246, 0.2)', 'rgba(59, 130, 246, 0.05)']}
          style={styles.iconGradient}
        >
          <Ionicons name={module.icon as any} size={28} color="#3B82F6" />
        </LinearGradient>
      </View>
      <View style={styles.headerTextContainer}>
        <Text style={styles.title}>{module.title}</Text>
        {module.subtitle && (
          <Text style={styles.subtitle}>{module.subtitle}</Text>
        )}
      </View>
    </View>
  </View>
));

MemoizedHeader.displayName = 'MemoizedHeader';

const MemoizedDisclaimer = memo(() => (
  <View style={styles.disclaimerSection}>
    <LinearGradient
      colors={['rgba(245, 158, 11, 0.1)', 'rgba(245, 158, 11, 0.05)']}
      style={styles.disclaimerCard}
    >
      <View style={styles.disclaimerIconContainer}>
        <Ionicons name="medical" size={24} color="#F59E0B" />
      </View>
      <View style={styles.disclaimerTextContainer}>
        <Text style={styles.disclaimerTitle}>Medical Disclaimer</Text>
        <Text style={styles.disclaimerText}>
          This resource is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. If you need medical assistance or are experiencing severe withdrawal symptoms, please contact a healthcare provider immediately.
        </Text>
      </View>
    </LinearGradient>
  </View>
));

MemoizedDisclaimer.displayName = 'MemoizedDisclaimer';

const LoadingState = memo(() => (
  <View style={styles.loadingContainer}>
    <ActivityIndicator size="large" color="#3B82F6" />
    <Text style={styles.loadingText}>Loading content...</Text>
  </View>
));

LoadingState.displayName = 'LoadingState';

const ErrorState = memo(({ error, onRetry }: { error: string; onRetry: () => void }) => (
  <View style={styles.errorContainer}>
    <Ionicons name="warning" size={48} color="#EF4444" />
    <Text style={styles.errorTitle}>Content Error</Text>
    <Text style={styles.errorText}>{error}</Text>
    <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
      <Text style={styles.retryButtonText}>Try Again</Text>
    </TouchableOpacity>
  </View>
));

ErrorState.displayName = 'ErrorState';

export default function ModuleDetailScreen() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  
  // Use basic memory management
  useResourceMemoryManagement();
  
  // Find the module across all categories (memoized)
  const module = React.useMemo(() => {
    for (const category of resourcesData.categories) {
      const foundModule = category.modules.find(m => m.id === moduleId);
      if (foundModule) return foundModule;
    }
    return undefined;
  }, [moduleId]);

  // Use the direct content loading hook (no caching)
  const { content, isLoading, error, refreshContent } = useResourceContent(moduleId);
  
  // Memoized callbacks
  const handleBackPress = useCallback(() => {
    router.push('/resources');
  }, []);

  const handleRenderComplete = useCallback((metrics: { renderTime: number; contentLength: number }) => {
    if (__DEV__) {
      console.log(`🎨 Markdown rendered in ${metrics.renderTime.toFixed(2)}ms for ${metrics.contentLength} characters`);
    }
  }, []);
  
  if (!module) {
    return (
      <ThemedView style={styles.container}>
        <StatusBar style="light" />
        
        {/* Simplified background for error state */}
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
        <LinearGradient
          colors={[
            "rgba(0, 0, 0, 1)",
            "rgba(59, 130, 246, 0.04)",
            "rgba(0, 0, 0, 1)",
          ]}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFill}
        />

        <SafeAreaView
          style={styles.safeArea}
          edges={["top", "left", "right", "bottom"]}
        >
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
            >
              <Ionicons name="arrow-back" size={24} color="#3B82F6" />
            </TouchableOpacity>
            <Text style={styles.title}>Module Not Found</Text>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />

      {/* Optimized background layers */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#000000" }]} />
      <LinearGradient
        colors={[
          "rgba(0, 0, 0, 1)",
          "rgba(59, 130, 246, 0.04)",
          "rgba(0, 0, 0, 1)",
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      
      {/* Reduced particles for better performance */}
      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        {/* Memoized header */}
        <MemoizedHeader module={module} onBackPress={handleBackPress} />

        <ScrollView 
          style={styles.scrollView} 
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true} // Important for performance
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.scrollContent}>
            {/* Content card with optimized rendering */}
            <View style={styles.contentCard}>
              {isLoading ? (
                <LoadingState />
              ) : error ? (
                <ErrorState error={error} onRetry={refreshContent} />
              ) : (
                <OptimizedMarkdownWithMetrics
                  content={content}
                  enableVirtualization={content.length > 3000}
                  onRenderComplete={handleRenderComplete}
                />
              )}
            </View>
            
            {/* Memoized disclaimer */}
            <MemoizedDisclaimer />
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
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
  },
  backButtonInner: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  moduleIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
    shadowColor: 'rgba(59, 130, 246, 0.3)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  iconGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'RethinkSans',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 4,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 120,
  },
  contentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#9CA3AF',
    fontSize: 16,
    fontFamily: 'RethinkSans',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#EF4444',
    marginTop: 10,
    fontFamily: 'RethinkSans',
  },
  errorText: {
    fontSize: 15,
    color: '#D1D5DB',
    marginTop: 5,
    marginBottom: 20,
    fontFamily: 'RethinkSans',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'RethinkSans',
  },
  disclaimerSection: {
    marginBottom: 24,
  },
  disclaimerCard: {
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
    shadowColor: 'rgba(245, 158, 11, 0.2)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },
  disclaimerIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
  },
  disclaimerTextContainer: {
    flex: 1,
  },
  disclaimerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.3,
  },
  disclaimerText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#D1D5DB',
    fontFamily: 'RethinkSans',
    letterSpacing: -0.1,
  },
});

const markdownStyles = {
  body: {
    color: '#F3F4F6',
    fontSize: 17,
    lineHeight: 28,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.2,
  },
  heading1: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800' as '800',
    marginTop: 0,
    marginBottom: 16,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.5,
    textShadowColor: 'rgba(59, 130, 246, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heading2: {
    color: '#3B82F6',
    fontSize: 24,
    fontWeight: '700' as '700',
    marginTop: 24,
    marginBottom: 12,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.4,
  },
  heading3: {
    color: '#60A5FA',
    fontSize: 20,
    fontWeight: '600' as '600',
    marginTop: 20,
    marginBottom: 8,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.3,
  },
  heading4: {
    color: '#93C5FD',
    fontSize: 18,
    fontWeight: '600' as '600',
    marginTop: 16,
    marginBottom: 6,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.2,
  },
  paragraph: {
    color: '#F3F4F6',
    fontSize: 17,
    lineHeight: 28,
    marginBottom: 16,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.2,
  },
  bullet_list: {
    marginVertical: 12,
    paddingLeft: 20,
  },
  ordered_list: {
    marginVertical: 12,
    paddingLeft: 20,
  },
  list_item: {
    color: '#F3F4F6',
    fontSize: 17,
    lineHeight: 26,
    marginBottom: 8,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.1,
  },
  bullet_list_icon: {
    color: '#3B82F6',
    fontSize: 18,
    marginRight: 8,
  },
  blockquote: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    borderRadius: 8,
    padding: 16,
    marginVertical: 16,
    color: '#A5B4FC',
    fontStyle: 'italic' as 'italic',
    shadowColor: 'rgba(59, 130, 246, 0.2)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  table: {
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 12,
    marginVertical: 16,
    overflow: 'hidden' as 'hidden',
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  th: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    color: '#FFFFFF',
    fontWeight: '700' as '700',
    padding: 12,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.2,
  },
  tr: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.1)',
  },
  td: {
    color: '#F3F4F6',
    padding: 12,
    fontFamily: 'RethinkSans',
    fontSize: 16,
    lineHeight: 24,
  },
  strong: {
    color: '#FBBF24',
    fontWeight: '700' as '700',
  },
  em: {
    color: '#A5B4FC',
    fontStyle: 'italic' as 'italic',
  },
  code_inline: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    color: '#FBBF24',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    fontFamily: 'monospace',
    fontSize: 15,
  },
  link: {
    color: '#60A5FA',
    textDecorationLine: 'underline' as 'underline',
  },
  hr: {
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    height: 2,
    marginVertical: 20,
    borderRadius: 1,
  },
}; 