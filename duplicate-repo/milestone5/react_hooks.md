# Preventing Unnecessary Renders with useCallback Reflection 

## What problem does useCallback solve?
When a component re-renders, functions defined within the component are recreated with new references. When these functions are passed as props to memoised child components, the changes in function references can cause unnecessary child component re-renders. useCallback addresses this issue by caching a function reference between renders and reusing it as long as its dependencies remain unchanged. When used together with memo(), it can prevent unnecessary child component re-renders and improve application performance. In my implementation, I used the Profiler in React Developer Tools to observe the rendering behaviour of the parent and child components. When I clicked the "Re-render Parent" button, I observed that CallbackDemo re-rendered while ChildComponent did not, demonstrating the effectiveness of using useCallback together with memo().

## How does useCallback work differently from useMemo?
Both useCallback and useMemo use memoisation to optimise performance. However, they differ in what they cache.
- useMemo: Caches the result of a calculation to prevent unnecessary recomputation.
- useCallback: Caches the function reference itself to maintain a stable reference between renders.
Unlike useMemo, useCallback does not execute the function when caching it.

## When would useCallback not be useful?
- If a child component is not memoised, it will generally re-render whenever its parent re-renders, even if the function reference remains unchanged.
- If the dependencies change on every render, the function reference will also change, reducing the benefits of memoisation.
- If a function does not need to maintain a stable reference between renders, using useCallback may be unnecessary.

https://react.dev/reference/react/useCallback