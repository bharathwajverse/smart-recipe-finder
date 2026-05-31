import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import RecipeList from '../components/RecipeList';
import RecipeModal from '../components/RecipeModal';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const fetchRecipes = async (query = '') => {
    setLoading(true);
    setError(null);
    try {
      const url = query 
        ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        : 'https://www.themealdb.com/api/json/v1/1/search.php?s=chicken'; // Default search

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }

      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError('Something went wrong while fetching recipes. Please try again.');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = (query) => {
    fetchRecipes(query);
    // Wait for render then scroll
    setTimeout(() => window.scrollTo({ top: 600, behavior: 'smooth' }), 100);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeRecipeModal = () => {
    setSelectedRecipe(null);
  };

  return (
    <>
      <Hero onSearch={handleSearch} />
      <RecipeList 
        recipes={recipes} 
        loading={loading} 
        error={error} 
        onRecipeClick={handleRecipeClick} 
      />
      {selectedRecipe && (
        <RecipeModal 
          recipe={selectedRecipe} 
          onClose={closeRecipeModal} 
        />
      )}
    </>
  );
};

export default Home;
