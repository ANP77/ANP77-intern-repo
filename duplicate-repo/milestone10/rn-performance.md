# Performance Optimization in React Native

## What are the most common performance issues in React Native?
- Unnecessary component re-rendering
- Computationally expensive operations
- Inefficient rendering of large lists
- Unoptimised images
- Slow animations 
- Memory leaks

## How do useMemo and useCallback improve performance?
useMemo memoises the result of a calculation between renders, avoiding unnecessary recalculations when its dependencies remain unchanged. useCallback memoises a function reference between renders until its dependencies change. It is particularly useful when passing functions as props to child components that use React.memo, as it helps prevent unnecessary re-rendering.

## What tools can you use to measure and monitor app performance?
React Native DevTools provides several tools for monitoring application performance. The React Profiler can be used to analyse component rendering and identify unnecessary re-renders, while the Memory panel can be used to inspect JavaScript memory usage and investigate potential memory leaks.
