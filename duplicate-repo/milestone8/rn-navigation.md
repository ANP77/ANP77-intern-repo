# Navigation in React Native using React Navigation Reflection

## What are the key differences between stack, tab, and drawer navigation?
- Stack Navigation: Organises screens in a stack, where new screens are placed on top of previous screens. Users can return to previous screens by removing screens from the stack. It is commonly used for sequential navigation flows, such as authentication and viewing item details.
- Tab Navigation: Allows users to switch between different screens using tabs, typically displayed at the top or bottom of the screen. It provides convenient access to the main sections of an application.
- Drawer Navigation: Provides a sliding side menu that allows users to navigate between different screens or sections of an application. It is useful for applications with multiple navigation options without occupying permanent screen space.

## How does React Navigation handle screen transitions?
React Navigation manages screen transitions through navigators that maintain the navigation state, including the active screen, routes and navigation history. When a navigation action is triggered using methods such as navigation.navigate() or navigation.goBack(), React Navigation updates the navigation state and displays the appropriate screen. 

## How would you implement deep linking in a React Native app?
Deep linking allows users to navigate directly to a specific screen within an application through a URL without manually navigating through other screens. I would implement deep linking using React Navigation and Expo Linking by defining a linking configuration that specifies the supported URL prefixes and maps URL paths to corresponding screens. This configuration would then be passed to the NavigationContainer through the linking prop.