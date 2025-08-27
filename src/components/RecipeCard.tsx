import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartOutline } from '@fortawesome/free-regular-svg-icons';

interface Recipe {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  isFavorite: boolean;
  onToggleFavorite: (recipe: Recipe) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ 
  recipe, 
  onSelect, 
  isFavorite, 
  onToggleFavorite 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover cursor-pointer"
          onClick={() => onSelect(recipe)}
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(recipe);
          }}
          className="absolute top-2 right-2 p-2 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors"
        >
          <FontAwesomeIcon 
            icon={isFavorite ? faHeartSolid : faHeartOutline}
            className={isFavorite ? 'text-red-500' : 'text-gray-400'}
          />
        </button>
      </div>
      <div className="p-4">
        <h3 
          className="font-semibold text-lg text-gray-900 mb-2 cursor-pointer hover:text-blue-600 transition-colors line-clamp-2"
          onClick={() => onSelect(recipe)}
        >
          {recipe.strMeal}
        </h3>
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            {recipe.strCategory}
          </span>
          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
            {recipe.strArea}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;