# Making API Calls with Axios Reflection

## Why is it useful to create a reusable Axios instance?
Creating a reusable Axios instance allows common API configurations, such as the base URL, default headers, request timeouts and interceptors, to be defined in a centralised location. This reduces code duplication, ensures consistency across API requests and improves code maintainability. If a configuration needs to be updated, it can be changed in one location rather than modifying each individual API request.

Resource: https://medium.com/@sumitlaxane06/why-you-should-use-an-axios-instance-for-api-calls-cdd3333d98ac

## How does intercepting requests help with authentication?
Request interceptors allow outgoing API requests to be modified before they are sent to the server. In the implementation, the request interceptor retrieves the authentication token from local storage and attaches it to the Authorization header if available. This eliminates the need to manually attach the authentication token to every API request and ensures consistent authentication handling throughout the application.

Resource: https://medium.com/@tessintaiwan/what-are-request-interceptors-and-response-interceptors-how-are-they-used-a179c362e6c0

## What happens if an API request times out, and how can you handle it?
When an API request exceeds the configured timeout duration, Axios aborts the request and returns an error. This prevents the application from waiting indefinitely for a response. Timeout errors can be handled by logging the error, displaying an appropriate message to the user, redirecting the user to another page or service or allowing the user to retry the request when appropriate.

Resource: https://apidog.com/blog/handle-axios-timeout/

