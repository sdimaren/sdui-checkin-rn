# DailyCheckIn

DailyCheckIn is a mental health check-in application built with **React Native (Expo)** and **Server-Driven UI (SDUI)**. It features an AI-powered backend that dynamically generates personalized reflection steps based on the user's mood.

## Features

- **Server-Driven UI**: The application's layout and flow are controlled by the backend, allowing for dynamic updates without app store releases.
- **AI-Powered Customization**: Uses Google Gemini to generate personalized "Reflection" screens with tailored breathing exercises and journal prompts based on the user's mood.
- **Interactive Components**: Includes mood trackers, journal inputs, and animated breathing exercises.
- **Smooth Animations**: Powered by `react-native-reanimated` and `lottie-react-native`.

## Tech Stack

### Frontend (`/src`)
- **Framework**: React Native with Expo
- **State Management**: Zustand, TanStack Query
- **Styling & UI**: Custom components, React Native Reanimated
- **Language**: TypeScript

### Backend (`/server`)
- **Server**: Apollo Server (GraphQL)
- **AI Integration**: Google Generative AI (Gemini)
- **Language**: TypeScript

## Project Structure

### `/src` (Frontend)
- **`api/`**: GraphQL queries and client setup.
- **`components/`**: Reusable UI components (Animations, Forms, Layout).
- **`core/`**: SDUI engine (`SDUIRenderer`, `ComponentRegistry`).
- **`features/`**: Feature-specific logic (e.g., `DailyCheckInScreen`).
- **`types/`**: TypeScript definitions for SDUI components.

### `/server` (Backend)
- **`src/index.ts`**: Entry point for the Apollo Server.
- **`src/schema.ts`**: GraphQL schema definitions.
- **`src/ai.ts`**: Logic for generating AI-driven content using Gemini.
- **`src/data/`**: JSON data files for static steps (e.g., `steps.json`).

## Getting Started

### Prerequisites
- Node.js
- npm or yarn
- Expo Go app (for testing on device)

### Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Create a `.env` file in the `server/` directory.
   - Add your Gemini API Key: `GEMINI_API_KEY=your_api_key_here`.
4. Start the server:
   ```bash
   npm start
   ```
   The server will run at `http://localhost:4000`.

### Frontend Setup
1. Navigate to the root directory:
   ```bash
   cd ..
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo app:
   ```bash
   npm start
   ```
4. Scan the QR code with Expo Go to run on your device.

## How It Works

1. **Initial Load**: The app queries `startCheckIn`, and the server returns the first step (e.g., Mood Check).
2. **User Interaction**: The user submits their mood.
3. **AI Generation**: The backend receives the mood, and the AI generates a custom "Reflection" step (JSON) with specific breathing exercises and prompts.
4. **Dynamic Rendering**: The frontend receives the new step and renders it using the `SDUIRenderer`.

