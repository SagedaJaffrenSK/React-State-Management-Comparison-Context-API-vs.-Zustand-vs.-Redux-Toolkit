import { useRef } from 'react';

// Tracks how many times the calling component has rendered.
// Only intended for development-mode profiling/benchmarking.
export function useRenderCount() {
  const count = useRef(0);
  count.current += 1;
  return count.current;
}
