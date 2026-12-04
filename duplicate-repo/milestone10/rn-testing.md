# Writing Unit and Integration Tests for React Native Reflection

## Why is testing important in React Native development?
Testing is important in React Native development because it helps identify bugs early, verify component behaviour and prevent regressions when changes are made to an application. It also improves code reliability and helps developers maintain a consistent user experience across different devices and platforms. Automated testing allows developers to verify functionality more efficiently and make changes with greater confidence.

## How do you mock API calls in tests?
API calls can be mocked using Jest by replacing the actual API request function with a mock function that returns predefined responses. For example, jest.fn() can be used to mock the fetch() function, while mockResolvedValueOnce() and mockRejectedValueOnce() can be used to simulate successful and failed API requests. This allows developers to test how components handle different responses without relying on an actual network connection or external API.

## What’s the difference between unit and integration tests?
Unit tests focus on testing individual units of code, such as functions or components, in isolation to verify that they behave as expected. Integration tests focus on verifying whether multiple parts of an application work together correctly. For example, testing whether a component renders the expected text can be considered a unit test, while testing whether a component fetches data, updates its state and displays the returned data can be considered an integration test.