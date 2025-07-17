import React, { memo, useMemo, useState, useCallback, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Dimensions, StyleSheet } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { useFocusEffect } from '@react-navigation/native';

interface OptimizedMarkdownProps {
  content: string;
  maxHeight?: number;
  enableVirtualization?: boolean;
}

// Memoized markdown styles to prevent recreation on every render
const createMarkdownStyles = () => ({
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
    fontWeight: '800' as const,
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
    fontWeight: '700' as const,
    marginTop: 24,
    marginBottom: 12,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.4,
  },
  heading3: {
    color: '#60A5FA',
    fontSize: 20,
    fontWeight: '600' as const,
    marginTop: 20,
    marginBottom: 8,
    fontFamily: 'RethinkSans',
    letterSpacing: -0.3,
  },
  heading4: {
    color: '#93C5FD',
    fontSize: 18,
    fontWeight: '600' as const,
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
    fontStyle: 'italic' as const,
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
    overflow: 'hidden' as const,
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  th: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    color: '#FFFFFF',
    fontWeight: '700' as const,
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
    fontWeight: '700' as const,
  },
  em: {
    color: '#A5B4FC',
    fontStyle: 'italic' as const,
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
    textDecorationLine: 'underline' as const,
  },
  hr: {
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    height: 2,
    marginVertical: 20,
    borderRadius: 1,
  },
});

// Memoized styles - created once and reused
const MEMOIZED_STYLES = createMarkdownStyles();

// Optimized content chunking for virtual rendering
const chunkContent = (content: string, chunkSize: number = 1500): string[] => {
  const chunks: string[] = [];
  let currentChunk = '';
  const lines = content.split('\n');
  
  for (const line of lines) {
    const lineWithNewline = currentChunk ? '\n' + line : line;
    
    if (currentChunk.length + lineWithNewline.length > chunkSize && currentChunk.length > 0) {
      chunks.push(currentChunk.trim());
      currentChunk = line;
    } else {
      currentChunk += lineWithNewline;
    }
  }
  
  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }
  
  return chunks;
};

// Virtualized chunk component
const VirtualizedChunk = memo(({ content, isVisible }: { content: string; isVisible: boolean }) => {
  if (!isVisible) {
    // Render placeholder with estimated height
    const estimatedHeight = content.length * 0.3; // Rough estimate
    return <View style={{ height: Math.min(estimatedHeight, 1000) }} />;
  }

  return (
    <Markdown style={MEMOIZED_STYLES}>
      {content}
    </Markdown>
  );
});

VirtualizedChunk.displayName = 'VirtualizedChunk';

// Main optimized markdown component with focus tracking
export const OptimizedMarkdown = memo<OptimizedMarkdownProps>(({ 
  content, 
  maxHeight = Dimensions.get('window').height * 0.8,
  enableVirtualization = true 
}) => {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [shouldRender, setShouldRender] = useState(true);
  const renderTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Track screen focus to prevent background rendering
  useFocusEffect(
    useCallback(() => {
      setShouldRender(true);
      
      return () => {
        setShouldRender(false);
        // Clear any pending renders
        if (renderTimeoutRef.current) {
          clearTimeout(renderTimeoutRef.current);
        }
      };
    }, [])
  );

  // Don't render if screen is not focused
  if (!shouldRender || !content) {
    return <View style={{ height: 200 }} />; // Placeholder
  }
  
  // Memoize content chunks with smaller threshold for better performance
  const chunks = useMemo(() => {
    if (!enableVirtualization || content.length < 3000) {
      return [content]; // Don't chunk small content
    }
    return chunkContent(content, 1500);
  }, [content, enableVirtualization]);

  // Calculate visible chunks for virtualization
  const visibleChunks = useMemo(() => {
    if (!enableVirtualization || chunks.length === 1) {
      return chunks.map((_, index) => index);
    }

    const chunkHeight = 400; // Estimated height per chunk
    const startIndex = Math.max(0, Math.floor(scrollOffset / chunkHeight) - 1);
    const endIndex = Math.min(chunks.length - 1, startIndex + Math.ceil(maxHeight / chunkHeight) + 2);
    
    return Array.from({ length: endIndex - startIndex + 1 }, (_, i) => startIndex + i);
  }, [scrollOffset, chunks.length, maxHeight, enableVirtualization]);

  const handleScroll = useCallback((event: any) => {
    if (enableVirtualization && shouldRender) {
      setScrollOffset(event.nativeEvent.contentOffset.y);
    }
  }, [enableVirtualization, shouldRender]);

  // For small content, render directly without virtualization
  if (!enableVirtualization || content.length < 3000) {
    return (
      <Markdown style={MEMOIZED_STYLES}>
        {content}
      </Markdown>
    );
  }

  // Render virtualized content
  return (
    <ScrollView
      style={[styles.container, { maxHeight }]}
      onScroll={handleScroll}
      scrollEventThrottle={100}
      removeClippedSubviews={true}
      showsVerticalScrollIndicator={true}
    >
      {chunks.map((chunk, index) => (
        <VirtualizedChunk
          key={index}
          content={chunk}
          isVisible={visibleChunks.includes(index) && shouldRender}
        />
      ))}
    </ScrollView>
  );
});

OptimizedMarkdown.displayName = 'OptimizedMarkdown';

// Performance monitoring wrapper with focus tracking
export const OptimizedMarkdownWithMetrics = memo<OptimizedMarkdownProps & { 
  onRenderComplete?: (metrics: { renderTime: number; contentLength: number }) => void;
}>(({ onRenderComplete, ...props }) => {
  const startTime = useMemo(() => performance.now(), []);
  const [isFocused, setIsFocused] = useState(true);
  
  // Track screen focus
  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      
      return () => {
        setIsFocused(false);
      };
    }, [])
  );

  React.useEffect(() => {
    if (isFocused && props.content) {
      const renderTime = performance.now() - startTime;
      onRenderComplete?.({
        renderTime,
        contentLength: props.content.length
      });
    }
  }, [startTime, props.content.length, onRenderComplete, isFocused]);

  // Don't render if screen is not focused
  if (!isFocused) {
    return <View style={{ height: 200 }} />;
  }

  return <OptimizedMarkdown {...props} />;
});

OptimizedMarkdownWithMetrics.displayName = 'OptimizedMarkdownWithMetrics';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

// Export memoized styles for external use if needed
export { MEMOIZED_STYLES as markdownStyles }; 