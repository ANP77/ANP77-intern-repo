# React Native Stylesheets vs CSS-in-JS Reflection

## Why does React Native use camelCase instead of traditional CSS properties?
React Native uses JavaScript objects to define styles rather than traditional CSS stylesheets. Therefore, style property names follow JavaScript naming conventions and use camelCase instead of kebab-case. For example, background-color in CSS is written as backgroundColor in React Native, while font-size is written as fontSize. 

## What are the benefits of using StyleSheet.create() over inline styles?
StyleSheet.create() allows developers to separate styling from component logic, improving code readability, reusability and maintainability. When styles are defined outside a component, the same style objects can be reused across multiple renders, reducing unnecessary object creation. 

## How would you handle different screen sizes in React Native?
I would use flexible layouts with Flexbox, percentage-based dimensions and built-in React Native utilities such as Dimensions and useWindowDimensions(). The useWindowDimensions() hook automatically updates when the application window dimensions change, allowing developers to dynamically adjust font sizes, spacing and layouts based on the available screen space.