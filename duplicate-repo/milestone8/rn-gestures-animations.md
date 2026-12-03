# Handling Gestures and Animations in React Native Reflection

## What are the differences between Animated and react-native-reanimated?
Animated is a built-in React Native API used to create animations such as fading, scaling and moving components. It supports running certain animations on the native UI thread using the useNativeDriver option. React Native Reanimated is an external library that provides more advanced animation capabilities through shared values and worklets, allowing animation logic to run directly on the UI thread. It is particularly useful for complex and gesture-driven animations.

## How does react-native-gesture-handler improve gesture performance?
React Native Gesture Handler uses the platform's native touch handling system to recognise gestures, reducing reliance on the JavaScript thread. This allows gesture interactions to remain responsive even when the JavaScript thread is busy. It also integrates with React Native Reanimated to provide smooth gesture-driven animations.

## When would you use gestures instead of buttons in a UI?
I would use gestures when they provide a more natural and intuitive way for users to interact with an application. For example, swiping can be used to dismiss items, dragging to reorder items, pinching to zoom into images and long pressing to display additional options. However, buttons may be more appropriate when actions need to be easily discoverable and accessible.

## Why is InteractionManager.runAfterInteractions necessary?
InteractionManager.runAfterInteractions() was designed to delay computationally expensive JavaScript tasks until active interactions and registered animations were completed. This helped prevent interruptions to animations and maintain a smooth and responsive user experience. However, InteractionManager is now deprecated, and React Native recommends using requestIdleCallback() instead for scheduling non-urgent work during idle periods.