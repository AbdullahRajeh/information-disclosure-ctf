# Information Disclosure CTF Challenge

This is a Node.js/Express based CTF challenge that demonstrates Information Disclosure vulnerabilities. 

## Vulnerability Overview
The application contains a debug mode that can be activated via specific headers or query parameters, leaking sensitive internal information, including API keys and internal endpoints.

## Objectives
- Identify the debug mode activation.
- Extract the administrative API key.
- Access the administrative endpoint to retrieve the flag.

## Getting Started
1. Install dependencies: `npm install`
2. Start the server: `npm start`
3. The server will be running on `http://localhost:3000`
