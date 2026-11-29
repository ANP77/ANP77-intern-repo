# Understanding React Hooks useEffect Reflection 

## When should you use useEffect instead of handling logic inside event handlers?
useEffect should be used when a component needs to synchronise with external systems, such as managing timers, subscriptions, event listeners or fetching data in response to changes in state or props. Event handlers are more suitable when an action is triggered by a specific user interaction, such as clicking a button or submitting a form.

## What happens if you don’t provide a dependency array?
If a dependency array is not provided, useEffect runs after every committed render of the component, which can result in unnecessary effect executions. An empty dependency array ([]) allows the effect to run on mount, while an array containing specific dependencies allows the effect to run on mount and whenever those dependencies change.

## How can improper use of useEffect cause performance issues?
- Unnecessary effect executions: Omitting the dependency array or using unstable dependencies can cause effects to run more frequently than necessary.
- Infinite rendering loops: Updating state inside an effect can cause continuous re-rendering if the state update repeatedly triggers the effect.
- Unnecessary API requests: Repeatedly fetching the same data can increase network usage and slow down the application.
- Memory leaks: Failing to implement appropriate cleanup functions can leave timers, subscriptions or event listeners active even after a component unmounts.

Resource: https://medium.com/@tucecifcii/useeffect-and-performance-optimizations-a8b36e14e75e

# Optimizing Performance with useMemo Reflection 

## How does useMemo improve performance?
useMemo improves performance by caching the result of a calculation between renders. Instead of performing the calculation every time a component re-renders, React reuses the cached result if the dependencies have not changed. This reduces unnecessary computations and can improve application responsiveness, particularly when working with large datasets or computationally expensive operations.

## When should you avoid using useMemo?
- Simple calculations: When a calculation is inexpensive and can be performed quickly, the overhead of memoisation may outweigh its benefits.
- Frequently changing dependencies: If the dependencies change on every render, the calculation will still be performed repeatedly, reducing the benefits of memoisation.
- Unnecessary optimisation: Overusing useMemo can increase memory usage and code complexity without providing significant performance improvements.

## What happens if you remove useMemo from your implementation?
Without useMemo, the expensive calculation would run every time the component re-renders, even when its dependency remains unchanged. In my implementation, I included two buttons to demonstrate this behaviour. With useMemo, clicking the "Re-render Component" button updates the test count without repeating the expensive calculation, whereas clicking the "Increase List by 100" button changes the list size and triggers recalculation. If useMemo is removed, clicking either button would cause the expensive calculation to run again. Although the calculated result would remain the same when only the test count changes, unnecessary computations would be performed, potentially reducing performance.

Resource: https://react.dev/reference/react/useMemo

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