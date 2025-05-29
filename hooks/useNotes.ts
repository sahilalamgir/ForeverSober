import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { Alert } from 'react-native';
import { persistCache } from '@/lib/queryClient';
import { useEffect } from 'react';

export interface Note {
  id: string;
  file_name: string;
  extracted_text: string;
  page_count: number;
  created_at: string;
  status: string;
  flashcards?: any[];
  quiz?: any[];
  summary?: string;
}

// SECURITY FIX: Enhanced query keys with user ID validation
export const noteKeys = {
  all: ['notes'] as const,
  lists: () => [...noteKeys.all, 'list'] as const,
  list: (userId: string) => {
    if (!userId) throw new Error('User ID required for cache key');
    return [...noteKeys.lists(), userId] as const;
  },
  details: () => [...noteKeys.all, 'detail'] as const,
  detail: (noteId: string, userId: string) => {
    if (!userId || !noteId) throw new Error('User ID and Note ID required for cache key');
    return [...noteKeys.details(), userId, noteId] as const;
  },
};

// Fetch notes function with enhanced error handling
const fetchNotes = async (userId: string): Promise<Note[]> => {
  if (!userId) {
    throw new Error('User ID is required to fetch notes');
  }

  const { data: userNotesData, error } = await supabase
    .from('user_notes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching notes:', error);
    throw error;
  }

  return userNotesData?.map(note => ({
    id: note.note_id,
    file_name: note.file_name || 'Untitled.pdf',
    extracted_text: note.extracted_text || '',
    page_count: note.page_count || 0,
    created_at: note.created_at,
    status: note.flashcards && note.quiz && note.summary ? 'processed' : 'processing',
    flashcards: note.flashcards,
    quiz: note.quiz,
    summary: note.summary
  })) || [];
};

// Fetch single note function with enhanced security
const fetchNote = async (noteId: string, userId: string): Promise<Note> => {
  if (!userId || !noteId) {
    throw new Error('User ID and Note ID are required to fetch note');
  }

  const { data: userNoteData, error } = await supabase
    .from('user_notes')
    .select('*')
    .eq('note_id', noteId)
    .eq('user_id', userId)
    .single();

  if (error) {
    console.error('Error fetching note:', error);
    throw error;
  }

  return {
    id: userNoteData.note_id,
    file_name: userNoteData.file_name || 'Untitled.pdf',
    extracted_text: userNoteData.extracted_text || '',
    page_count: userNoteData.page_count || 0,
    created_at: userNoteData.created_at,
    status: userNoteData.flashcards && userNoteData.quiz && userNoteData.summary ? 'processed' : 'processing',
    flashcards: userNoteData.flashcards,
    quiz: userNoteData.quiz,
    summary: userNoteData.summary
  };
};

// Hook for fetching all notes with improved security
export const useNotes = () => {
  const { user } = useAuth();
  
  const query = useQuery({
    queryKey: user?.id ? noteKeys.list(user.id) : ['notes', 'disabled'],
    queryFn: () => {
      if (!user?.id) {
        return Promise.resolve([]);
      }
      return fetchNotes(user.id);
    },
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000, // 5 minutes - reduced for better security
    gcTime: 10 * 60 * 1000, // 10 minutes - reduced for better security
    refetchInterval: false,
    refetchIntervalInBackground: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: (failureCount, error) => {
      // Only retry network errors, not auth errors
      if (error?.message?.includes('JWT') || error?.message?.includes('auth')) {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });

  // Persist cache after successful fetch
  useEffect(() => {
    if (query.isSuccess && query.data && user?.id) {
      persistCache(user.id).catch(error => {
        console.error('Failed to persist cache after notes fetch:', error);
      });
    }
  }, [query.isSuccess, query.data, user?.id]);

  // Return consistent structure regardless of user state
  return {
    data: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
};

// Hook for fetching a single note with improved security
export const useNote = (noteId: string) => {
  const { user } = useAuth();
  
  const query = useQuery({
    queryKey: user?.id && noteId ? noteKeys.detail(noteId, user.id) : ['note', 'disabled'],
    queryFn: () => {
      if (!user?.id || !noteId) {
        return Promise.resolve(null);
      }
      return fetchNote(noteId, user.id);
    },
    enabled: !!user?.id && !!noteId,
    staleTime: 3 * 60 * 1000, // 3 minutes - reduced for better security
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchInterval: false,
    refetchIntervalInBackground: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: (failureCount, error) => {
      if (error?.message?.includes('JWT') || error?.message?.includes('auth')) {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });

  // Persist cache after successful fetch
  useEffect(() => {
    if (query.isSuccess && query.data && user?.id) {
      persistCache(user.id).catch(error => {
        console.error('Failed to persist cache after note fetch:', error);
      });
    }
  }, [query.isSuccess, query.data, user?.id]);

  // Return consistent structure regardless of user state
  return {
    data: query.data || null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
};

// Hook for invalidating notes cache with user validation
export const useInvalidateNotes = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return async () => {
    if (!user?.id) {
      console.warn('Cannot invalidate notes cache without authenticated user');
      return;
    }
    
    queryClient.invalidateQueries({ queryKey: noteKeys.list(user.id) });
    
    // Persist cache after invalidation
    try {
      await persistCache(user.id);
    } catch (error) {
      console.error('Failed to persist cache after invalidation:', error);
    }
  };
};

// Hook for manually checking processing status with user validation
export const useCheckProcessingStatus = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return async (noteId?: string) => {
    if (!user?.id) {
      console.warn('Cannot check processing status without authenticated user');
      return;
    }
    
    if (noteId) {
      // Check specific note
      queryClient.invalidateQueries({ queryKey: noteKeys.detail(noteId, user.id) });
    } else {
      // Check all notes
      queryClient.invalidateQueries({ queryKey: noteKeys.list(user.id) });
    }
    
    // Persist cache after status check
    try {
      await persistCache(user.id);
    } catch (error) {
      console.error('Failed to persist cache after status check:', error);
    }
  };
};

// Hook for prefetching a note with user validation
export const usePrefetchNote = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  return (noteId: string) => {
    if (!user?.id || !noteId) {
      console.warn('Cannot prefetch note without authenticated user and note ID');
      return;
    }
    
    queryClient.prefetchQuery({
      queryKey: noteKeys.detail(noteId, user.id),
      queryFn: () => fetchNote(noteId, user.id),
      staleTime: 3 * 60 * 1000,
    });
  };
};