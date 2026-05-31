import React from 'react';
import RecipeCard from './RecipeCard';
import { Loader2 } from 'lucide-react';
import './RecipeList.css';

const RecipeList = ({ recipes, loading, error, onRecipeClick }) => {
  if (loading) {
    return (
      <div className="recipe-status">
        <Loader2 size={48} className="spinner" />
        <p>Finding delicious recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recipe-status error">
        <p>{error}</p>
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="recipe-status empty">
        <p>No recipes found. Try searching for something else!</p>
      </div>
    );
  }

  return (
    <div className="container recipe-list-container">
      <h2 className="section-title">Latest Recipes</h2>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard 
            key={recipe.idMeal} 
            recipe={recipe} 
            onClick={onRecipeClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default RecipeList;
