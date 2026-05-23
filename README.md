# Moviefy - Movie Discovery App

A React + Vite application that allows users to discover and manage their favorite movies.

## Features

- Browse movies and view detailed information
- Mark movies as favorites
- Navigate between Home and Favorites pages
- Responsive design with modern UI
- Built with React and Vite for optimal performance

## Project Structure

```
moviefy/
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── css/             # Stylesheets
│   ├── App.jsx
│   └── main.jsx
├── public/              # Static assets
└── vite.config.js       # Vite configuration
```

## Technology Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **The Movie DB API** - Movie data source
- **ESLint** - Code linting

## Important Note: The Movie DB API Access

⚠️ **The MovieDB API has geographic restrictions and does not work from India.** If you are accessing this application from India, you will not be able to fetch movie data from the API due to regional blocking policies implemented by The Movie Database.

## Getting Started

1. Install dependencies:

   ```
   npm install
   ```

2. Start the development server:

   ```
   npm run dev
   ```

3. Build for production:
   ```
   npm run build
   ```
