// Performance monitoring utilities for the resources system

interface PerformanceMetric {
  name: string;
  startTime: number;
  duration?: number;
}

class PerformanceMonitor {
  private metrics: Map<string, PerformanceMetric> = new Map();
  private static instance: PerformanceMonitor;

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  startTiming(name: string): void {
    this.metrics.set(name, {
      name,
      startTime: performance.now(),
    });
  }

  endTiming(name: string): number | null {
    const metric = this.metrics.get(name);
    if (!metric) {
      console.warn(`Performance metric "${name}" not found`);
      return null;
    }

    const duration = performance.now() - metric.startTime;
    metric.duration = duration;
    
    if (__DEV__) {
      console.log(`⚡ Performance: ${name} took ${duration.toFixed(2)}ms`);
    }

    return duration;
  }

  getMetric(name: string): PerformanceMetric | undefined {
    return this.metrics.get(name);
  }

  getAllMetrics(): PerformanceMetric[] {
    return Array.from(this.metrics.values()).filter(metric => metric.duration !== undefined);
  }

  clearMetrics(): void {
    this.metrics.clear();
  }

  // Check if performance is degraded
  isPerformanceDegraded(threshold: number = 100): boolean {
    const recentMetrics = this.getAllMetrics().slice(-10); // Last 10 operations
    const averageDuration = recentMetrics.reduce((sum, metric) => sum + (metric.duration || 0), 0) / recentMetrics.length;
    return averageDuration > threshold;
  }
}

// Memory usage monitoring
export const checkMemoryUsage = (): void => {
  if (__DEV__ && 'memory' in performance) {
    const memory = (performance as any).memory;
    const usedJSHeapSize = Math.round(memory.usedJSHeapSize / 1048576); // Convert to MB
    const totalJSHeapSize = Math.round(memory.totalJSHeapSize / 1048576);
    
    console.log(`🧠 Memory Usage: ${usedJSHeapSize}MB / ${totalJSHeapSize}MB`);
    
    // Warn if memory usage is high
    if (usedJSHeapSize > 50) {
      console.warn('⚠️ High memory usage detected. Consider clearing caches.');
    }
  }
};

// Content loading performance wrapper
export const withPerformanceTracking = <T extends (...args: any[]) => any>(
  fn: T,
  name: string
): T => {
  return ((...args: any[]) => {
    const monitor = PerformanceMonitor.getInstance();
    monitor.startTiming(name);
    
    try {
      const result = fn(...args);
      monitor.endTiming(name);
      return result;
    } catch (error) {
      monitor.endTiming(name);
      throw error;
    }
  }) as T;
};

// Debounce utility for expensive operations
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): T => {
  let timeout: NodeJS.Timeout;
  
  return ((...args: any[]) => {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  }) as T;
};

// Throttle utility for frequent operations
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): T => {
  let inThrottle: boolean;
  
  return ((...args: any[]) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  }) as T;
};

// Resource optimization recommendations
export const getOptimizationRecommendations = (): string[] => {
  const monitor = PerformanceMonitor.getInstance();
  const recommendations: string[] = [];
  
  // Check content loading performance
  const contentMetrics = monitor.getAllMetrics().filter(m => m.name.includes('content'));
  const slowContentLoads = contentMetrics.filter(m => (m.duration || 0) > 200);
  
  if (slowContentLoads.length > 0) {
    recommendations.push('Consider reducing content size or implementing progressive loading');
  }
  
  if (monitor.isPerformanceDegraded()) {
    recommendations.push('Performance degradation detected - consider clearing caches');
  }
  
  // Check memory usage
  if (__DEV__ && 'memory' in performance) {
    const memory = (performance as any).memory;
    const usagePercentage = (memory.usedJSHeapSize / memory.totalJSHeapSize) * 100;
    
    if (usagePercentage > 70) {
      recommendations.push('High memory usage - consider implementing content virtualization');
    }
  }
  
  return recommendations;
};

// Export singleton instance
export const performanceMonitor = PerformanceMonitor.getInstance();

// Resource-specific performance helpers
export const trackContentLoad = (moduleId: string) => {
  return {
    start: () => performanceMonitor.startTiming(`content-load-${moduleId}`),
    end: () => performanceMonitor.endTiming(`content-load-${moduleId}`),
  };
};

export const trackScrollPerformance = (screenName: string) => {
  return {
    start: () => performanceMonitor.startTiming(`scroll-${screenName}`),
    end: () => performanceMonitor.endTiming(`scroll-${screenName}`),
  };
}; 