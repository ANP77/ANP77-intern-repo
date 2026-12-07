# Debugging React Native Apps (Flipper, Metro, and Console Logs)
 
## How does Metro help in debugging a React Native app?
Metro is the JavaScript bundler used by React Native. It helps developers identify syntax errors, missing dependencies and bundling issues. When using Expo, application logs, warnings and error messages can also be displayed in the terminal, allowing developers to monitor application behaviour and identify issues. 

## What debugging features does Flipper provide?
Flipper is a mobile application debugging platform that provides features such as network request inspection, application log inspection, native layout inspection and database inspection through supported plugins. It also supports additional plugins that extend its debugging capabilities. 

## How can you inspect network requests in React Native?
Network requests can be inspected using the Expo Network panel in React Native DevTools or browser developer tools when running the application. These tools allow developers to inspect request URLs, HTTP methods, status codes, headers, response data and request timings. Console logs can also be used to identify network failures and monitor retry attempts.

# Reflection 
I installed Flipper and explored its interface and available plugins. However, Flipper is no longer integrated by default into modern React Native applications. Due to the lack of built-in Flipper integration in Expo Go, I was unable to connect my application to Flipper. Instead, I explored React Native DevTools and used browser developer tools to inspect network requests.