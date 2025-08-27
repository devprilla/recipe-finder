# Recipe Finder App

A responsive React application for discovering and saving your favorite recipes using TheMealDB API.

## Project Overview

Recipe Finder is a frontend capstone project built with React, TypeScript, and Tailwind CSS. Users can search for recipes by name, view detailed recipe information including ingredients and cooking instructions, watch tutorial videos, and save their favorite recipes locally.

## Features

### Core Functionality
- **Recipe Search**: Search for recipes by dish name using TheMealDB API
- **Recipe Grid**: Clean, responsive grid layout displaying recipe thumbnails, titles, categories, and cuisines
- **Detailed Recipe View**: Complete recipe information including:
  - Full ingredients list with measurements
  - Step-by-step cooking instructions
  - Embedded YouTube tutorial videos
  - Link to original recipe source
- **Favorites System**: Save and manage favorite recipes with localStorage persistence
- **Navigation**: Seamless navigation between Home and Favorites sections

### Technical Features
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Error Handling**: Graceful handling of API errors and empty states
- **Loading States**: User-friendly loading indicators
- **Professional UI**: Clean, minimal design with FontAwesome icons
- **TypeScript**: Full type safety throughout the application

## API Used

This application uses [TheMealDB API](https://www.themealdb.com/api.php) which provides:
- Recipe search by name
- Detailed recipe information
- High-quality recipe images
- YouTube video links
- Ingredient lists and measurements

### API Endpoints Used:
- Search recipes: `https://www.themealdb.com/api/json/v1/1/search.php?s={query}`
- Recipe details: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}`

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: FontAwesome
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: localStorage for favorites
- **HTTP Client**: Fetch API

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── SearchBar.tsx       # Recipe search input
│   ├── RecipeCard.tsx      # Individual recipe card
│   ├── RecipeList.tsx      # Recipe grid layout
│   ├── RecipeDetail.tsx    # Detailed recipe view
│   ├── Favorites.tsx       # Favorites page
│   └── Footer.tsx          # Site footer
├── App.tsx                 # Main application component
├── main.tsx               # Application entry point
├── index.css              # Tailwind CSS imports
└── vite-env.d.ts          # Vite type definitions
```

## How to Run Locally

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-finder-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## Deployment Notes

### Building for Production

1. **Create production build**
   ```bash
   npm run build
   ```

2. **Preview production build locally**
   ```bash
   npm run preview
   ```

### Deployment Options

The application can be deployed to various static hosting platforms:

- **Netlify**: Connect your repository for automatic deployments
- **Vercel**: Zero-configuration deployment with GitHub integration
- **GitHub Pages**: Free hosting for public repositories
- **Firebase Hosting**: Google's hosting platform with CDN

### Environment Considerations

- No environment variables required
- Uses external API (TheMealDB) - ensure your hosting platform allows external API calls
- All data is fetched client-side, no backend required
- Favorites are stored in browser localStorage

## Features Breakdown

### Search Functionality
- Real-time recipe search as user types
- Error handling for failed API requests
- Loading states during search operations
- Empty state handling for no results

### Recipe Display
- Responsive grid layout (1-4 columns based on screen size)
- Recipe cards with thumbnail, title, category, and cuisine
- Hover effects and smooth transitions
- Heart icon for favorites toggle

### Recipe Details
- Full-screen recipe view with back navigation
- Complete ingredient list with measurements
- Step-by-step instructions
- Embedded YouTube video player
- External source links
- Responsive design for all screen sizes

### Favorites Management
- Add/remove recipes from favorites
- Persistent storage using localStorage
- Dedicated favorites page
- Empty state when no favorites saved
- Visual indicators for favorite status

## Design Principles

- **Minimal & Professional**: Clean, uncluttered interface
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Responsive**: Mobile-first design approach
- **Performance**: Optimized images and efficient re-renders
- **User Experience**: Intuitive navigation and clear feedback

## Future Enhancements

Potential features for future development:
- Recipe categories and filtering
- Advanced search options
- Recipe ratings and reviews
- Shopping list generation
- Social sharing capabilities
- Offline functionality with service workers

---

*This project was created as a Frontend Capstone project demonstrating React, TypeScript, API integration, and responsive web design skills.*