import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import Favorites from './components/Favorites';
import Footer from './components/Footer';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

type CurrentView = 'home' | 'favorites' | 'detail';

function App() {
  const [currentView, setCurrentView] = useState<CurrentView>('home');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('recipe-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('recipe-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const searchRecipes = async (query: string) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
      const data = await response.json();
      
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      setError('Failed to search recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipeId(recipe.idMeal);
    setCurrentView('detail');
  };

  const handleBackToResults = () => {
    setCurrentView('home');
    setSelectedRecipeId(null);
  };

  const handleToggleFavorite = (recipe: Recipe) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.idMeal === recipe.idMeal);
      if (isFavorite) {
        return prev.filter(fav => fav.idMeal !== recipe.idMeal);
      } else {
        return [...prev, recipe];
      }
    });
  };

  const handleNavigate = (page: 'home' | 'favorites') => {
    setCurrentView(page);
    setSelectedRecipeId(null);
  };

  const isRecipeFavorite = (recipe: Recipe) => {
    return favorites.some(fav => fav.idMeal === recipe.idMeal);
  };

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Image with Blur Effect */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter blur-sm scale-110"
          style={{
            backgroundImage: "url('/background.jpg')", 
          }}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header 
          currentPage={currentView === 'detail' ? 'home' : currentView} 
          onNavigate={handleNavigate} 
        />
        
        <main className="flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {currentView === 'home' && (
              <>
                <div className="text-center mb-12">
                  <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
                    Discover Amazing Recipes
                  </h1>
                  <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow">
                    Search thousands of recipes from around the world. Find your next favorite dish!
                  </p>
                </div>

                <SearchBar onSearch={searchRecipes} loading={loading} />

                {loading && (
                  <div className="text-center py-12">
                    <div className="text-lg text-white drop-shadow">Searching for recipes...</div>
                  </div>
                )}

                {error && (
                  <div className="text-center py-12">
                    <p className="text-red-200 text-lg bg-red-600/80 inline-block px-4 py-2 rounded-lg backdrop-blur-sm">{error}</p>
                  </div>
                )}

                {!loading && !error && hasSearched && (
                  <RecipeList
                    recipes={recipes}
                    onSelectRecipe={handleSelectRecipe}
                    favorites={favorites}
                    onToggleFavorite={handleToggleFavorite}
                  />
                )}

                {!loading && !error && !hasSearched && (
                  <div className="text-center py-16">
                    <p className="text-white/80 text-lg drop-shadow">
                      Start by searching for a recipe above!
                    </p>
                  </div>
                )}
              </>
            )}

            {currentView === 'favorites' && (
              <Favorites
                favorites={favorites}
                onSelectRecipe={handleSelectRecipe}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {currentView === 'detail' && selectedRecipeId && (
              <RecipeDetail
                recipeId={selectedRecipeId}
                onBack={handleBackToResults}
                isFavorite={favorites.some(fav => fav.idMeal === selectedRecipeId)}
                onToggleFavorite={(recipe) => handleToggleFavorite(recipe)}
              />
            )}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;