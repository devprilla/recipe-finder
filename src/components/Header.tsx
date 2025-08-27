import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils } from '@fortawesome/free-solid-svg-icons';

interface HeaderProps {
  currentPage: 'home' | 'favorites';
  onNavigate: (page: 'home' | 'favorites') => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <FontAwesomeIcon icon={faUtensils} className="text-blue-600 text-xl" />
            <h1 className="text-xl font-bold text-gray-900">Recipe Finder</h1>
          </div>
          <nav className="flex space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'home'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('favorites')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'favorites'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Favorites
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;