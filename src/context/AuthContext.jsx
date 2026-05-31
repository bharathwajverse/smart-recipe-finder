import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulated session check
  useEffect(() => {
    // In-memory mock: we don't persist to local storage.
    // If the page reloads, the user will be logged out.
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simple mock validation
    if (email && password.length >= 6) {
      setUser({
        id: Date.now().toString(),
        email,
        name: email.split('@')[0],
        savedRecipes: []
      });
      toast.success('Successfully logged in!');
      setLoading(false);
      return true;
    }
    
    setLoading(false);
    toast.error('Invalid credentials. Password must be at least 6 characters.');
    throw new Error('Invalid credentials');
  };

  const signup = async (email, password, name) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (email && password.length >= 6 && name) {
      setUser({
        id: Date.now().toString(),
        email,
        name,
        savedRecipes: []
      });
      toast.success('Account created successfully!');
      setLoading(false);
      return true;
    }
    
    setLoading(false);
    toast.error('Invalid details. Password must be at least 6 characters.');
    throw new Error('Invalid details');
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  const saveRecipe = (recipe) => {
    if (!user) {
      toast.error('Please log in to save recipes');
      return;
    }

    setUser(prevUser => {
      // Check if already saved
      if (prevUser.savedRecipes.find(r => r.idMeal === recipe.idMeal)) {
        toast('Recipe is already saved!', { icon: 'ℹ️' });
        return prevUser;
      }
      
      toast.success('Recipe saved to your favorites!');
      return {
        ...prevUser,
        savedRecipes: [...prevUser.savedRecipes, recipe]
      };
    });
  };

  const removeRecipe = (recipeId) => {
    if (!user) return;
    
    setUser(prevUser => {
      toast.success('Recipe removed from favorites');
      return {
        ...prevUser,
        savedRecipes: prevUser.savedRecipes.filter(r => r.idMeal !== recipeId)
      };
    });
  };

  const isRecipeSaved = (recipeId) => {
    if (!user) return false;
    return user.savedRecipes.some(r => r.idMeal === recipeId);
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    saveRecipe,
    removeRecipe,
    isRecipeSaved
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
