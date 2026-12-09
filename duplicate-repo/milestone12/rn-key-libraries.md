# Understanding Key Libraries Used in Focus Bear

## Selected Libraries

### Redux
Redux is a state management library that provides a centralised store for managing shared application state. It allows different components to access and update shared data consistently. In Focus Bear, it could be used to manage user preferences, routines and focus session states.

### Axios
Axios is an HTTP client library used to communicate with APIs. It simplifies request and response handling and provides features such as interceptors, timeout configuration and error handling. In Focus Bear, it can facilitate communication between the application and backend services.

### React Native Reanimated
React Native Reanimated is an animation library that enables smooth and responsive animations and gesture-based interactions. It allows animation logic to execute on the UI thread, reducing reliance on the JavaScript thread and improving animation performance.

### Unfamiliar Library - React Native Background Fetch
React Native Background Fetch allows an application to periodically execute tasks while running in the background. It uses native background scheduling mechanisms provided by Android and iOS. Developers can register callback functions that execute when the operating system triggers a background fetch event. This can be useful for synchronising data and refreshing application information without requiring the user to actively interact with the application. However, the execution frequency depends on operating system restrictions, device settings and usage patterns.

## What is the purpose of Redux-Persist, and why is it useful?
Redux-Persist allows selected Redux state to be saved to persistent storage and restored when the application is reopened. This is useful for retaining information such as user preferences and application settings across sessions, improving continuity and reducing the need to retrieve the same information repeatedly.

## How does react-native-background-fetch differ from a normal timer?
A normal JavaScript timer, such as setTimeout or setInterval, executes callbacks after specified time intervals while the JavaScript runtime is active. These timers may be suspended when the application moves into the background. React Native Background Fetch uses native operating system scheduling mechanisms to execute periodic background tasks. Unlike normal timers, its execution intervals are not guaranteed because the operating system determines when background tasks can run based on factors such as battery usage and application activity.

## Why does Focus Bear use Auth0 instead of handling authentication manually?
Auth0 provides an established authentication and identity management solution with features such as secure login, token management, multi-factor authentication and social login integration. Using Auth0 reduces the complexity and security risks associated with developing and maintaining a custom authentication system. It also allows developers to focus more on the application's core functionality.

## How does PostHog help improve the user experience in Focus Bear?
PostHog provides product analytics that help developers understand how users interact with the application. It can be used to identify frequently used features, understand user behaviour and identify areas where users experience difficulties or discontinue certain activities. These insights can support data-driven decisions when improving application functionality, usability and accessibility, while respecting user privacy.

## What’s the difference between Sentry and PostHog, and when would you use each?
Sentry primarily focuses on application error monitoring, crash reporting and performance monitoring. It helps developers identify, investigate and resolve technical issues affecting application reliability. PostHog primarily focuses on product analytics and understanding user behaviour within the application. I would use Sentry to investigate application crashes, errors or performance issues and PostHog to understand feature usage, user engagement and potential usability issues.

## How does react-native-localize work, and how does it interact with i18next?
React Native Localize retrieves localisation preferences from the user's device, such as preferred languages and regional settings. These preferences can be used to configure i18next, which manages translation resources and selects the appropriate translations. Together, these libraries allow the application to display content in the user's preferred supported language and adapt to regional preferences.

## If you had to remove one library and replace it with an alternative, which one would you choose and why?
I would consider replacing react-native-vector-icons with lucide-react-native. Lucide provides a wide range of customisable icons with a consistent visual style. It uses SVG-based icons that can be easily customised in terms of size, colour and stroke width. This could help maintain visual consistency across Focus Bear's interface and improve the flexibility of its UI design. 