import { QueryClient } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create a custom query client with optimized settings
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Reduced cache times for better security
      staleTime: 5 * 60 * 1000, // 5 minutes (reduced from 30)
      gcTime: 10 * 60 * 1000, // 10 minutes (reduced from 60)
      retry: 2,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      refetchOnMount: false,
      networkMode: 'online',
    },
    mutations: {
      retry: 1,
      networkMode: 'online',
    },
  },
});

// SECURITY: User-specific AsyncStorage keys
const getCacheStorageKey = (userId: string) => `react-query-cache-${userId}`;
const GLOBAL_CACHE_KEY = 'react-query-cache'; // Legacy key for cleanup

// SECURITY FIX: Secure cache persistence with user isolation
export const persistCache = async (userId?: string) => {
  if (!userId) {
    console.warn('Cannot persist cache without user ID');
    return;
  }

  try {
    const cacheData = queryClient.getQueryCache().getAll()
      .filter(query => isUserOwnedCacheKey(query.queryKey, userId))
      .map(query => ({
        queryKey: query.queryKey,
        queryHash: query.queryHash,
        data: query.state.data,
        dataUpdatedAt: query.state.dataUpdatedAt,
        userId: userId, // Add user ID for additional validation
      }));
    
    const storageKey = getCacheStorageKey(userId);
    await AsyncStorage.setItem(storageKey, JSON.stringify(cacheData));
    
    // Clean up legacy global cache
    await AsyncStorage.removeItem(GLOBAL_CACHE_KEY);
    
    console.log(`Cache persisted for user ${userId}: ${cacheData.length} entries`);
  } catch (error) {
    console.error('Failed to persist cache:', error);
    // On error, clear the cache to prevent data leakage
    await clearUserCache(userId);
  }
};

// SECURITY FIX: Secure cache restoration with strict user validation
export const restoreCache = async (currentUserId?: string) => {
  if (!currentUserId) {
    console.warn('Cannot restore cache without user ID - skipping for security');
    return;
  }

  try {
    const storageKey = getCacheStorageKey(currentUserId);
    const cachedData = await AsyncStorage.getItem(storageKey);
    
    if (!cachedData) {
      console.log(`No cached data found for user ${currentUserId}`);
      return;
    }

    const parsedData = JSON.parse(cachedData);
    
    if (!Array.isArray(parsedData)) {
      console.error('Invalid cache data format - clearing cache');
      await AsyncStorage.removeItem(storageKey);
      return;
    }

    let restoredCount = 0;
    parsedData.forEach((item: any) => {
      // Triple validation for security
      if (
        item.userId === currentUserId && // Validate stored user ID
        item.queryKey && 
        Array.isArray(item.queryKey) &&
        isUserOwnedCacheKey(item.queryKey, currentUserId) && // Validate cache key ownership
        item.data !== undefined
      ) {
        queryClient.setQueryData(item.queryKey, item.data);
        restoredCount++;
      } else {
        console.warn('Rejected cache entry for security reasons:', item.queryKey);
      }
    });
    
    console.log(`Cache restored for user ${currentUserId}: ${restoredCount} entries`);
    
    // Clean up any legacy global cache data
    await cleanupLegacyCache();
    
  } catch (error) {
    console.error('Failed to restore cache:', error);
    // On error, clear all cache to prevent data leakage
    await clearUserCache(currentUserId);
  }
};

// SECURITY FIX: Enhanced cache key validation
const isUserOwnedCacheKey = (queryKey: readonly unknown[], currentUserId: string): boolean => {
  if (!Array.isArray(queryKey) || !currentUserId) {
    return false;
  }
  
  // Validate note lists: ['notes', 'list', userId]
  if (queryKey.length === 3 && queryKey[0] === 'notes' && queryKey[1] === 'list') {
    return queryKey[2] === currentUserId;
  }
  
  // Validate individual notes: ['notes', 'detail', userId, noteId]
  if (queryKey.length === 4 && queryKey[0] === 'notes' && queryKey[1] === 'detail') {
    return queryKey[2] === currentUserId;
  }
  
  // SECURITY: Reject any unknown patterns to prevent bypass
  console.warn('Unknown cache key pattern rejected:', queryKey);
  return false;
};

// SECURITY FIX: Comprehensive cache clearing function
export const clearCache = async (userId?: string) => {
  try {
    if (userId) {
      // Clear specific user's cache
      await clearUserCache(userId);
    } else {
      // Clear everything (emergency cleanup)
      queryClient.clear();
      await clearAllStoredCache();
    }
    console.log('Cache cleared successfully');
  } catch (error) {
    console.error('Failed to clear cache:', error);
    // Force clear everything on error
    queryClient.clear();
    await clearAllStoredCache();
  }
};

// SECURITY FIX: Clear specific user's cache with comprehensive cleanup
export const clearUserCache = async (userId?: string) => {
  if (!userId) {
    console.warn('Cannot clear user cache without user ID - clearing all cache');
    await clearCache();
    return;
  }

  try {
    // Clear from memory
    const allQueries = queryClient.getQueryCache().getAll();
    allQueries.forEach(query => {
      if (isUserOwnedCacheKey(query.queryKey, userId)) {
        queryClient.removeQueries({ queryKey: query.queryKey });
      }
    });

    // Clear from persistent storage
    const storageKey = getCacheStorageKey(userId);
    await AsyncStorage.removeItem(storageKey);
    
    console.log(`User cache cleared for ${userId}`);
  } catch (error) {
    console.error('Failed to clear user cache:', error);
    // On error, force clear everything
    queryClient.clear();
    await clearAllStoredCache();
  }
};

// SECURITY: Clean up all stored cache data
const clearAllStoredCache = async () => {
  try {
    // Get all AsyncStorage keys
    const allKeys = await AsyncStorage.getAllKeys();
    
    // Find all cache-related keys
    const cacheKeys = allKeys.filter(key => 
      key === GLOBAL_CACHE_KEY || key.startsWith('react-query-cache-')
    );
    
    // Remove all cache keys
    if (cacheKeys.length > 0) {
      await AsyncStorage.multiRemove(cacheKeys);
      console.log(`Cleared ${cacheKeys.length} cache storage keys`);
    }
  } catch (error) {
    console.error('Failed to clear all stored cache:', error);
  }
};

// SECURITY: Clean up legacy cache data
const cleanupLegacyCache = async () => {
  try {
    await AsyncStorage.removeItem(GLOBAL_CACHE_KEY);
  } catch (error) {
    console.error('Failed to cleanup legacy cache:', error);
  }
};

// SECURITY: Get cache statistics for monitoring
export const getCacheStats = (userId?: string) => {
  const allQueries = queryClient.getQueryCache().getAll();
  
  if (!userId) {
    return {
      totalQueries: allQueries.length,
      userQueries: 0,
      unknownQueries: allQueries.length
    };
  }
  
  const userQueries = allQueries.filter(query => 
    isUserOwnedCacheKey(query.queryKey, userId)
  );
  
  return {
    totalQueries: allQueries.length,
    userQueries: userQueries.length,
    unknownQueries: allQueries.length - userQueries.length
  };
};

// SECURITY: Emergency cache cleanup (for critical security situations)
export const emergencyCacheClear = async () => {
  console.warn('Emergency cache clear initiated');
  try {
    // Clear all memory cache
    queryClient.clear();
    
    // Clear all AsyncStorage
    await clearAllStoredCache();
    
    // Clear any other potential cache locations
    const allKeys = await AsyncStorage.getAllKeys();
    const suspiciousKeys = allKeys.filter(key => 
      key.toLowerCase().includes('cache') || 
      key.toLowerCase().includes('query') ||
      key.toLowerCase().includes('notes')
    );
    
    if (suspiciousKeys.length > 0) {
      await AsyncStorage.multiRemove(suspiciousKeys);
      console.warn(`Emergency cleanup removed ${suspiciousKeys.length} suspicious keys`);
    }
    
    console.log('Emergency cache clear completed');
  } catch (error) {
    console.error('Emergency cache clear failed:', error);
  }
}; 