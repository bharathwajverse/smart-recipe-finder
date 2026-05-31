import React from 'react';
import SearchBar from './SearchBar';
import './Hero.css';

const Hero = ({ onSearch }) => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="container hero-content">
        <h1 className="hero-title">
          Discover Delicious <span className="highlight">Recipes</span>
        </h1>
        <p className="hero-subtitle">
          Find the best recipes from around the world. Search by ingredient, meal, or cuisine.
        </p>
        <div className="hero-search-wrapper">
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
