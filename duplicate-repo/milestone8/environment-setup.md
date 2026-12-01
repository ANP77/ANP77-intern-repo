# Setting up a React Native Development Environment (Expo & Metro Server)
 
 ## What is the role of Metro in React Native development?
Metro is a JavaScript bundler used in React Native development. It resolves dependencies, transforms source code and bundles JavaScript files and assets so that the application can run on the target platform. Metro also supports Fast Refresh, allowing developers to view code changes without manually restarting the application. It supports the debugging process by reporting bundling errors and integrating with React Native debugging tools.

## How does Expo simplify React Native development?
Expo simplifies React Native development by providing preconfigured development tools and services that reduce the need for manual configuration. It allows developers to quickly create React Native projects and test applications on physical mobile devices using Expo Go without setting up native development environments for basic applications. Expo also simplifies dependency management, cross-platform development, testing and debugging.

## What issues did you encounter, and how did you resolve them?
After installing Expo Go on my phone, I initially encountered a connection issue when attempting to open the application by scanning the QR code. The application was taking too long to load and displayed a message asking me to check my network connection. I attempted to resolve it by switching to my mobile hotspot. However, the issue persisted. I later identified that I was required to sign in to both Expo Go and Expo CLI. After signing in using the same Expo account on both devices and restarting the Metro development server, I was able to successfully run the application on my phone.

Resources: https://metrobundler.dev/docs/getting-started, https://docs.expo.dev/get-started/set-up-your-environment/, https://thoughtbot.com/blog/simplifying-react-native-development-with-expo