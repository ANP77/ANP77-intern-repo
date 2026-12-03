# Introduction to Unit Testing with Jest Reflection 

## Why is automated testing important in software development?
Automated testing is important because it helps developers identify bugs early, verify that code behaves as expected and prevent regressions when changes are made to an application. It also reduces the time and effort required for repetitive manual testing, improves code reliability and allows developers to make changes with greater confidence.

## What did you find challenging when writing your first Jest test?
The most challenging part was setting up Jest rather than writing the test itself. I initially had to understand why Babel was needed to support the ES Module syntax used in my existing React project. I also encountered an issue with the Babel configuration file because it used CommonJS syntax while my project was configured to use ES Modules. I learned that changing the configuration file extension from .js to .cjs allows Node.js to recognise it as a CommonJS file. This helped me better understand the differences between module systems and how Jest can be configured to work with an existing React project.