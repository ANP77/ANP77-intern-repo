# Using Native Modules and Bridging in React Native

## Why would you need to use native modules in a React Native app?
Native modules allow React Native applications to access platform-specific functionality that may not be directly available through JavaScript or existing React Native APIs. They enable developers to interact with native device features such as system settings, notifications, background services, sensors and device hardware. 

## How does React Native communicate with native code?
React Native communicates with native code through native module interfaces that expose platform-specific functionality to JavaScript. Native modules can be implemented using Java or Kotlin on Android and Objective-C or Swift on iOS. In the legacy architecture, React Native uses a bridge to exchange serialised messages between JavaScript and native code. The New Architecture uses the JavaScript Interface (JSI) and TurboModules to enable more direct communication, reduce communication overhead and improve performance.

## What are some challenges of maintaining native bridges?
Challenges include maintaining separate native implementations for Android and iOS, managing platform-specific behaviour and ensuring compatibility with different operating system and React Native versions. Debugging can also be more complex because issues may occur within JavaScript, native code or the communication layer between them. Additionally, developers need to consider performance overhead, asynchronous operations, memory management and dependency compatibility. Maintaining native modules requires knowledge of platform-specific development languages and thorough testing across different devices and operating systems.
