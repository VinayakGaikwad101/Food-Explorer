# Food Explorer

A responsive web application for searching, filtering, and viewing detailed nutritional information about food products, built on top of the OpenFoodFacts API.

## Local Setup

1. Clone this repository.
2. Install dependencies by running `npm install`.
3. Start the development server with `npm run dev`.
4. Open `http://localhost:3000` in your browser.

## Technical Decisions & Architecture

While building this application, I focused on creating a resilient frontend that handles the quirks of a free, public API without compromising the user experience.

### API Proxy & CORS Handling

The OpenFoodFacts API enforces strict CORS policies and frequently throttles requests that lack specific `User-Agent` headers. To solve this, all external network requests are routed through a custom Next.js Route Handler (`app/api/proxy/route.ts`). This backend-for-frontend proxy safely attaches the required headers and bypasses browser CORS restrictions. It also implements an `AbortController` with a 10-second timeout to prevent the UI from hanging if the external database is under heavy load.

### Data Normalization Layer

The raw data returned by OpenFoodFacts is heavily nested, uses inconsistent naming conventions, and frequently misses fields. Rather than passing this messy data directly to the React components, I implemented an adapter pattern (`utils/mappers.ts`). This utility catches the raw JSON and transforms it into a clean, strictly typed `Product` interface. It provides safe fallbacks for missing data, keeping the UI components clean and free of excessive null checks.

### In-Memory Caching

To minimize redundant network requests and improve perceived load times, the API service layer uses a standard JavaScript `Map` to cache responses. Cache keys are generated based on query parameters (e.g., `search-nutella-1`). If a user navigates between categories or pages they have already visited, the data is served instantly from memory.

### Search State & API Optimization

To prevent race conditions and avoid hammering the API with a request on every keystroke, the search and filter controls manage their state locally. The application enters a "dirty state" when parameters are changed, visually prompting the user to click the search button to apply their filters. This ensures network calls are only made intentionally.

### Client-Side Sorting

To make the UI feel fast, sorting operations (A-Z, Z-A, and Nutrition Grades) are handled entirely on the client side using React's `useMemo` hook. By sorting the existing array in memory, we avoid unnecessary network round-trips to the server.

### Graceful Degradation

The OpenFoodFacts endpoint for categories (`categories.json`) is a massive payload and frequently times out. The application is built to handle these 500/504 errors gracefully. If the proxy catches a timeout, it passes a readable error message down to the frontend, which clears the loading state and displays a user-friendly error UI with a "Try Again" action, rather than crashing the application.

## Tech Stack

- **Framework:** Next.js (App Router, React 18)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Source:** OpenFoodFacts REST API

## Time Taken

**Total time to complete:** 5 hrs (1 hr studying the API structure, 4 hrs for development)
