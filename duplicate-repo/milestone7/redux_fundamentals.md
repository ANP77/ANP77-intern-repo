# Introduction to Redux Toolkit Reflection

## When should you use Redux instead of useState?
Redux is more suitable when an application has complex state that needs to be shared and accessed across multiple components. It provides a centralised store, making state easier to manage, update, track and debug while reducing the need to pass props through multiple levels of components. In contrast, useState is more suitable for managing simple, local state within individual components, such as form inputs, counters and toggle buttons.

Resources: https://redux.js.org/toolkit/api/createSlice, https://medium.com/@mayank2000jain/react-state-management-when-to-use-usestate-vs-redux-e556886de4cb

# Using Selectors in Redux Toolkit Reflection

## What are the benefits of using selectors instead of directly accessing state?
Selectors provide a reusable and centralised way to access specific values from the Redux store. Instead of repeating the same state access logic across multiple components, a selector function can be defined once and reused wherever the state is needed. This reduces code duplication and improves readability and maintainability. If the structure of the Redux state changes, the selector function can be updated in one location rather than modifying every component that accesses the state. Selectors can also be used to derive data from the state, and memoised selectors can improve performance by avoiding unnecessary recalculations.

Resource: https://redux.js.org/usage/deriving-data-selectors
