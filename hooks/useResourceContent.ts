import { useState, useEffect, useCallback, useRef } from 'react';
import { getModuleContent } from '@/constants/resourcesData';
import { useFocusEffect } from '@react-navigation/native';

interface UseResourceContentReturn {
  content: string;
  isLoading: boolean;
  error: string | null;
  refreshContent: () => void;
}

export const useResourceContent = (moduleId: string): UseResourceContentReturn => {
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const isScreenFocusedRef = useRef<boolean>(true);

  // Track screen focus to prevent background operations
  useFocusEffect(
    useCallback(() => {
      isScreenFocusedRef.current = true;
      
      return () => {
        isScreenFocusedRef.current = false;
        // Immediately abort any ongoing operations when screen loses focus
        if (abortControllerRef.current) {
          abortControllerRef.current.abort();
        }
        // Clear content immediately when navigating away
        setContent('');
        setIsLoading(true);
        setError(null);
      };
    }, [])
  );

  const loadContent = useCallback(async () => {
    if (!moduleId || !isScreenFocusedRef.current) return;

    // Cancel previous loading if still in progress
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      setIsLoading(true);
      setError(null);
      setContent(''); // Clear previous content immediately
      
      // Check if still focused before proceeding
      if (abortController.signal.aborted || !isScreenFocusedRef.current) return;

      // Add small delay to prevent blocking UI thread
      await new Promise(resolve => setTimeout(resolve, 0));
      
      if (abortController.signal.aborted || !isScreenFocusedRef.current) return;

      // Load content directly without any caching
      const moduleContent = getModuleContent(moduleId);
      
      if (!abortController.signal.aborted && isScreenFocusedRef.current) {
        setContent(moduleContent);
        setIsLoading(false);
      }
      
    } catch (err) {
      if (!abortController.signal.aborted && isScreenFocusedRef.current) {
        console.error('Error loading module content:', err);
        setError('Failed to load content. Please try again.');
        setContent('Content unavailable at the moment.');
        setIsLoading(false);
      }
    }
  }, [moduleId]);

  useEffect(() => {
    if (isScreenFocusedRef.current) {
      loadContent();
    }
    
    // Cleanup on unmount - clear content and abort operations
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      setContent('');
      setIsLoading(true);
      setError(null);
    };
  }, [loadContent]);

  const refreshContent = useCallback(() => {
    if (isScreenFocusedRef.current) {
      loadContent();
    }
  }, [loadContent]);

  return {
    content,
    isLoading,
    error,
    refreshContent,
  };
};

// No preloading - removed completely

// Simplified memory management (no caching to manage)
export const useResourceMemoryManagement = () => {
  useEffect(() => {
    // Force garbage collection hint periodically (if available)
    const cleanup = () => {
      if (global.gc) {
        global.gc();
      }
    };
    
    // Clean up every 30 seconds
    const intervalId = setInterval(cleanup, 30 * 1000);
    
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const clearCache = useCallback(() => {
    // No cache to clear
  }, []);

  const getCacheStats = useCallback(() => {
    return { size: 0, entries: [] };
  }, []);

  return { clearCache, getCacheStats };
}; 