import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import RecipeList from '../components/RecipeList';
import RecipeModal from '../components/RecipeModal';
import { BookmarkIcon } from 'lucide-react';
import './SavedRecipes.css';

const SavedRecipesPage = () => {
  const { user } = useAuth();
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeRecipeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <div className="saved-recipes-page">
      <div className="container">
        <div className="page-header">
          <BookmarkIcon size={32} className="header-icon" />
          <h1 className="page-title">My Saved Recipes</h1>
        </div>
        
        {user.savedRecipes.length === 0 ? (
          <div className="empty-state">
            <p>You haven't saved any recipes yet!</p>
            <p className="empty-subtitle">Go to the home page and browse to find your favorites.</p>
          </div>
        ) : (
          <RecipeList 
            recipes={user.savedRecipes} 
            loading={false} 
            error={null} 
            onRecipeClick={handleRecipeClick} 
          />
        )}
      </div>

      {selectedRecipe && (
        <RecipeModal 
          recipe={selectedRecipe} 
          onClose={closeRecipeModal} 
        />
      )}
    </div>
  );
};

export default SavedRecipesPage;
