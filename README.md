# Twitter App

A React-based Twitter-like application built with TypeScript, Vite, and Tailwind CSS.

## Features

- **User Management**: Register, login, update profile, and manage users
- **Tweets**: Create, view, delete, and search tweets
- **Social Features**: Follow/unfollow users, block/unblock users
- **Interactions**: Like/unlike tweets, retweet functionality
- **Suggestions**: Get user and tweet suggestions based on activity
- **Search**: Basic and advanced tweet search

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Backend API

Make sure your backend API is running on `http://localhost:8080` (or update the proxy configuration in `vite.config.ts`).

## Project Structure

```
src/
├── components/       # React components
├── context/         # React context (Auth)
├── pages/          # Page components
├── services/       # API service layer
├── types/          # TypeScript type definitions
├── App.tsx         # Main app component
└── main.tsx        # Entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

Create a `.env` file to customize the API URL:

```
VITE_API_URL=http://localhost:8080
```

## Technologies Used

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Axios
