import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import RecipeList from './RecipeList';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

interface FavoritesProps {
  favorites: Recipe[];
  onSelectRecipe: (recipe: Recipe) => void;
  onToggleFavorite: (recipe: Recipe) => void;
}

const Favorites: React.FC<FavoritesProps> = ({ 
  favorites, 
  onSelectRecipe, 
  onToggleFavorite 
}) => {
  if (favorites.length === 0) {
    return (
      <div className="text-center py-16">
        <FontAwesomeIcon icon={faHeart} className="text-gray-300 text-6xl mb-4" />
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">No Favorites Yet</h2>
        <p className="text-gray-500">
          Start exploring recipes and add them to your favorites by clicking the heart icon!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Favorite Recipes</h2>
        <p className="text-gray-600">
          You have {favorites.length} favorite {favorites.length === 1 ? 'recipe' : 'recipes'}
        </p>
      </div>
      <RecipeList
        recipes={favorites}
        onSelectRecipe={onSelectRecipe}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
};

export default Favorites;