import React, { memo, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemedView } from '@/components/ThemedView';
import { FloatingParticles } from '@/components/home/FloatingParticles';
import { resourcesData } from '@/constants/resourcesData';
import { useResourceMemoryManagement } from '@/hooks/useResourceContent';

// Memoized category component for better performance
const MemoizedCategory = memo(({ 
  category, 
  onModulePress 
}: { 
  category: typeof resourcesData.categories[0]; 
  onModulePress: (moduleId: string) => void; 
}) => (
  <View style={styles.categoryContainer}>
                {/* Enhanced category header */}
                <View style={styles.categoryHeader}>
                  <View style={styles.categoryIconContainer}>
                    <LinearGradient
                      colors={['rgba(59, 130, 246, 0.15)', 'rgba(59, 130, 246, 0.05)']}
                      style={styles.categoryIconGradient}
                    >
                      <Ionicons name={category.icon as any} size={24} color="#3B82F6" />
                    </LinearGradient>
                  </View>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryBadgeText}>{category.modules.length}</Text>
                  </View>
                </View>

                {/* Enhanced module cards */}
                <View style={styles.modulesGrid}>
                  {category.modules.map((module) => (
                    <TouchableOpacity
                      key={module.id}
                      style={styles.moduleCard}
          onPress={() => onModulePress(module.id)}
                      activeOpacity={0.8}
                    >
                      <LinearGradient
                        colors={['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
                        style={styles.moduleCardGradient}
                      >
                        <View style={styles.moduleContent}>
                          <View style={styles.moduleIcon}>
                            <LinearGradient
                              colors={['rgba(59, 130, 246, 0.2)', 'rgba(59, 130, 246, 0.05)']}
                              style={styles.moduleIconGradient}
                            >
                              <Ionicons name={module.icon as any} size={20} color="#3B82F6" />
                            </LinearGradient>
                          </View>
                          <View style={styles.moduleTextContainer}>
                            <Text style={styles.moduleTitle}>{module.title}</Text>
                            {module.subtitle && (
                              <Text style={styles.moduleSubtitle}>{module.subtitle}</Text>
                            )}
                          </View>
                          <View style={styles.chevronContainer}>
                            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
                          </View>
                        </View>
                      </LinearGradient>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
));

MemoizedCategory.displayName = 'MemoizedCategory';

// Memoized header component
const MemoizedHeader = memo(() => (
  <View style={styles.header}>
    <View style={styles.headerContent}>
      <View style={styles.headerIconContainer}>
        <LinearGradient
          colors={['rgba(59, 130, 246, 0.2)', 'rgba(59, 130, 246, 0.05)']}
          style={styles.headerIconGradient}
        >
          <Ionicons name="library" size={32} color="#3B82F6" />
        </LinearGradient>
      </View>
      <View style={styles.headerTextContainer}>
        <Text style={styles.title}>Resources</Text>
        <Text style={styles.subtitle}>Your comprehensive guide to quitting alcohol</Text>
      </View>
    </View>
  </View>
));

MemoizedHeader.displayName = 'MemoizedHeader';

export default function ResourcesScreen() {
  // No preloading - load only when user opens module
  
  // Use basic memory management
  useResourceMemoryManagement();

  // Clear any pending operations when screen loses focus
  useFocusEffect(
    useCallback(() => {
      return () => {
        // Force cleanup when navigating away from resources
        if (global.gc) {
          setTimeout(() => global.gc(), 100);
        }
      };
    }, [])
  );

  // Memoized navigation handler
  const handleModulePress = useCallback((moduleId: string) => {
    console.log('Navigating to moduleId:', moduleId);
    router.push(`/(tabs)/resources/${moduleId}`);
  }, []);

  // Memoized categories data for FlatList
  const categoriesData = useMemo(() => resourcesData.categories, []);

  // FlatList render function
  const renderCategory = useCallback(({ item: category }: { item: typeof resourcesData.categories[0] }) => (
    <MemoizedCategory
      key={category.id}
      category={category}
      onModulePress={handleModulePress}
    />
  ), [handleModulePress]);

  // FlatList key extractor
  const keyExtractor = useCallback((item: typeof resourcesData.categories[0]) => item.id, []);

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

      {/* Reduced floating particles for better performance */}
      <FloatingParticles />

      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "left", "right", "bottom"]}
      >
        {/* Memoized header */}
        <MemoizedHeader />

        <FlatList
          data={categoriesData}
          renderItem={renderCategory}
          keyExtractor={keyExtractor}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={2}
          updateCellsBatchingPeriod={50}
          initialNumToRender={3}
          windowSize={5}
          getItemLayout={undefined} // Auto-calculate for dynamic heights
          ListFooterComponent={<View style={styles.bottomSpacer} />}
          keyboardShouldPersistTaps="handled"
        />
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
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconContainer: {
    marginRight: 16,
    shadowColor: 'rgba(59, 130, 246, 0.3)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  headerIconGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: 'RethinkSans',
    letterSpacing: -0.8,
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
  },
  categoryContainer: {
    marginBottom: 32,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.15)',
  },
  categoryIconContainer: {
    marginRight: 12,
  },
  categoryIconGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: 'RethinkSans',
    letterSpacing: -0.4,
    flex: 1,
  },
  categoryBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  categoryBadgeText: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'RethinkSans',
  },
  modulesGrid: {
    gap: 12,
  },
  moduleCard: {
    borderRadius: 16,
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 6,
  },
  moduleCardGradient: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.1)',
  },
  moduleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  moduleIcon: {
    marginRight: 16,
    shadowColor: 'rgba(59, 130, 246, 0.2)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },
  moduleIconGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  moduleTextContainer: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: 'RethinkSans',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  moduleSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    fontFamily: 'RethinkSans',
    letterSpacing: -0.1,
    lineHeight: 20,
  },
  chevronContainer: {
    marginLeft: 12,
    padding: 4,
  },
  bottomSpacer: {
    height: 100,
  },
}); 