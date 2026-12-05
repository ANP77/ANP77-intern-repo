# Introduction to Unit Testing with Jest Reflection 

## Why is automated testing important in software development?
Automated testing is important because it helps developers identify bugs early, verify that code behaves as expected and prevent regressions when changes are made to an application. It also reduces the time and effort required for repetitive manual testing, improves code reliability and allows developers to make changes with greater confidence.

## What did you find challenging when writing your first Jest test?
The most challenging part was setting up Jest rather than writing the test itself. I initially had to understand why Babel was needed to support the ES Module syntax used in my existing React project. I also encountered an issue with the Babel configuration file because it used CommonJS syntax while my project was configured to use ES Modules. I learned that changing the configuration file extension from .js to .cjs allows Node.js to recognise it as a CommonJS file. This helped me better understand the differences between module systems and how Jest can be configured to work with an existing React project.

# Testing Redux with Jest
 
## What was the most challenging part of testing Redux?
The most challenging part was understanding how to structure the tests by providing an initial state, passing an appropriate action to the reducer and verifying the expected updated state. It was also important to ensure that each test was independent and covered the expected behaviour of the reducer.

## How do Redux tests differ from React component tests? 
Redux reducer tests focus on state management logic, such as verifying whether reducers update the state correctly in response to actions. These tests can be performed without rendering user interface components. React component tests, on the other hand, focus on component rendering, behaviour and user interactions. While Redux reducer tests validate the underlying state management logic, React component tests validate the behaviour of the user interface.

# Testing React Components with Jest & React Testing Library

## What are the benefits of using React Testing Library instead of testing implementation details?
React Testing Library focuses on testing components from a user's perspective by verifying rendered content, component behaviour and user interactions rather than internal implementation details. This makes tests more maintainable and less dependent on how a component is implemented. Changes to the internal implementation do not necessarily require changes to the tests as long as the expected behaviour remains the same.

## What challenges did you encounter when simulating user interaction?
The most challenging part was setting up the testing environment and understanding the additional dependencies required for React component testing. I encountered errors due to missing dependencies and learned how jsdom provides a simulated browser environment for testing React components. 

# Mocking API Calls in Jest

## Why is it important to mock API calls in tests?
Mocking API calls allows developers to test component behaviour without relying on actual network requests or external services. This makes tests faster, more reliable and consistent by allowing developers to control API responses. It also enables developers to test different scenarios, such as successful responses and network errors.

## What are some common pitfalls when testing asynchronous code?
- Failing to wait for asynchronous operations to complete
- Performing assertions before component state has been updated
- Not handling rejected promises 
- Failing to reset mocks between tests