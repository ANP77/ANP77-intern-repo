# Handling API Calls in React Native using Axios & Axios-Retry

## Why is Axios preferred over fetch in some cases?
Axios provides additional features that simplify API requests, such as automatic JSON response parsing, built-in timeout configuration, request and response interceptors and automatic rejection of unsuccessful HTTP responses. It also supports reusable API instances and integration with libraries such as Axios-Retry, making API requests easier to manage.

## How does Axios-Retry improve network reliability?
Axios-Retry improves network reliability by automatically retrying failed API requests when temporary network failures or eligible server errors occur. It allows developers to configure the number of retry attempts, retry conditions and delays between attempts. Exponential backoff progressively increases the delay between retries, helping reduce server load and allowing time for temporary network issues to resolve.

## How would you handle API failures gracefully in a React Native app?
- Use try/catch blocks to handle errors.
- Use Axios-Retry to handle temporary network failures.
- Display clear and user-friendly error messages.
- Provide users with an option to manually retry failed requests.
- Handle different HTTP status codes appropriately.
- Use response caching to display previously retrieved data when appropriate.