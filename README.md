# Vagabond AI: Travel Planning & Experience Engine

**Vertical:** Personalized AI Travel & Concierge

Vagabond AI is a highly scalable, extremely lightweight (< 10MB repository size) web application designed to act as your personalized travel concierge. Built with Next.js App Router, Tailwind CSS, and the Google Gemini API, it dynamically plans itineraries based on your budget, pace, interests, and constraints.

## Approach: State-Machine Logic for Travel Routing

The application utilizes a lightweight "State-Machine" approach (powered by `Zustand`) to manage the user's travel configuration. Instead of heavy global contexts or complex Redux stores, the UI and "Experience Engine" progress through defined states:
1.  **Constraint Capture State:** The user provides destination, dates, budget, pace, and mobility needs.
2.  **Generation State:** The UI locks, displaying a loading state while constraints are fed into the Google Gemini API.
3.  **Itinerary State:** The machine transitions to rendering the mapped itinerary. If users wish to modify a constraint (e.g., changing budget), the machine transitions back to generation state.

## Logic: Balancing Constraints with API Data

The core logic resides in `src/services/gemini.ts`. When constraints are collected, they are translated into a highly structured prompt for `gemini-2.5-flash`.
*   **Structured Outputs:** We enforce strict JSON schema output from Gemini, ensuring the returned itinerary maps perfectly to our TypeScript `ItineraryDay` interface.
*   **Fallback Logic:** If API keys are missing or the API rate limits are hit, the system gracefully falls back to mock data (`getMockItinerary`) so the UI remains functional for demonstration purposes.
*   **Asset Management:** To strictly adhere to the < 10MB repository limit, no local images are stored. All icons are rendered via lightweight SVG (`lucide-react`) and map interfaces use the Google Maps JS API.

## Assumptions

1.  **Stable Internet Connection:** The application relies on external APIs (Gemini, Google Maps) to function and does not currently support offline-first PWA capabilities.
2.  **Valid API Keys:** Full functionality requires valid API keys in `.env.local` for Google GenAI, Google Maps Platform, and Firebase.
3.  **Modern Browser:** The UI uses Tailwind v4 and modern CSS features (like `backdrop-blur`) that assume a reasonably modern browser.

## Setup & Running Locally

1.  **Install Dependencies:** We use npm (or pnpm/yarn).
    ```bash
    npm install
    ```

2.  **Environment Variables:** Configure `.env.local` with your API keys.
    ```env
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...
    GEMINI_API_KEY=...
    NEXT_PUBLIC_FIREBASE_API_KEY=...
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

4.  **Run Tests:**
    ```bash
    npm run test
    ```
