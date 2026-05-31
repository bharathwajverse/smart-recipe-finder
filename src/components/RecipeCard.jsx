import React from 'react';
import { Clock, Utensils } from 'lucide-react';
import './RecipeCard.css';

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div className="recipe-card" onClick={() => onClick(recipe)}>
      <div className="recipe-image-wrapper">
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          className="recipe-image"
          loading="lazy"
        />
        <div className="recipe-category">
          {recipe.strCategory}
        </div>
      </div>
      <div className="recipe-content">
        <h3 className="recipe-title">{recipe.strMeal}</h3>
        <div className="recipe-meta">
          <div className="meta-item">
            <Utensils size={16} />
            <span>{recipe.strArea}</span>
          </div>
          {/* TheMealDB doesn't provide time, using placeholder */}
          <div className="meta-item">
            <Clock size={16} />
            <span>30 mins</span>
          </div>
        </div>
        <button className="btn btn-primary recipe-btn">
          View Recipe
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
