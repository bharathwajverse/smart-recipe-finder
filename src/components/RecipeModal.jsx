import React, { useEffect } from 'react';
import { X, Play, List, ChefHat, Bookmark } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './RecipeModal.css';

const RecipeModal = ({ recipe, onClose }) => {
  const { user, saveRecipe, removeRecipe, isRecipeSaved } = useAuth();
  const isSaved = isRecipeSaved ? isRecipeSaved(recipe?.idMeal) : false;

  // Prevent scrolling on body when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!recipe) return null;

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push({
        ingredient: recipe[`strIngredient${i}`],
        measure: recipe[`strMeasure${i}`]
      });
    }
  }

  // Format instructions to paragraphs
  const instructions = recipe.strInstructions
    .split(/\r?\n/)
    .filter(step => step.trim().length > 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <button className="btn-icon modal-close" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="modal-header">
          <img 
            src={recipe.strMealThumb} 
            alt={recipe.strMeal} 
            className="modal-image"
          />
          <div className="modal-title-wrapper">
            <h2 className="modal-title">{recipe.strMeal}</h2>
            <div className="modal-tags">
              <span className="tag">{recipe.strCategory}</span>
              <span className="tag">{recipe.strArea}</span>
            </div>
            {user && (
              <button 
                className={`btn modal-save-btn ${isSaved ? 'saved' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  isSaved ? removeRecipe(recipe.idMeal) : saveRecipe(recipe);
                }}
              >
                <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
                {isSaved ? 'Saved' : 'Save Recipe'}
              </button>
            )}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-section ingredients-section">
            <h3 className="section-heading">
              <List size={20} className="heading-icon" />
              Ingredients
            </h3>
            <ul className="ingredients-list">
              {ingredients.map((item, index) => (
                <li key={index} className="ingredient-item">
                  <span className="ingredient-name">{item.ingredient}</span>
                  <span className="ingredient-measure">{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section instructions-section">
            <h3 className="section-heading">
              <ChefHat size={20} className="heading-icon" />
              Instructions
            </h3>
            <div className="instructions-content">
              {instructions.map((step, index) => (
                <p key={index} className="instruction-step">
                  <span className="step-number">{index + 1}</span>
                  {step}
                </p>
              ))}
            </div>
          </div>
        </div>

        {recipe.strYoutube && (
          <div className="modal-footer">
            <a 
              href={recipe.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary yt-btn"
            >
              <Play size={20} />
              Watch Video Tutorial
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeModal;
