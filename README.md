# Project 4: Frontend & Backend Integration

**Batch: 2026 Powered by DecodeLabs**

**Goal:** Integrate frontend with backend APIs.

## Key Requirements:
- Send requests from frontend to backend
- Display dynamic data on UI
- Handle basic errors and responses

## Key Skills:
API integration, asynchronous requests, full stack flow

## Overview
This project bridges the gap from isolated scripts to full-stack systems. It implements the I-P-O Architecture (Input-Process-Output) connecting the Frontend (Sensory Interface) to the Backend (Cognitive Vault) over the network.

### The I-P-O Architecture
- **Stage 1: Input (Sensory)** - The frontend initiates a network request across the internet.
- **Stage 2: Process (Cognitive)** - The Node server receives the request, processes it, and packages data into a JSON response.
- **Stage 3: Output (Motor)** - The frontend receives the payload and dynamically updates the DOM.

### Modern Fetching Mechanism
Using `async / await` and the native `fetch()` API to make cross-network requests without page reloads, ensuring the UI remains active and responsive.

### CORS
Configured Cross-Origin Resource Sharing (CORS) on the backend to allow requests from the frontend domain.
