import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
export default function SingleRecipe() {
  /*------------------------*/
  let { id } = useParams();
  let [recipe, setRecipe] = useState([])
  async function fetchRecipe() {
    let res = await fetch(`https://dummyjson.com/recipes/${id}`)
    let data = await res.json()
    setRecipe(data)
  }
  useEffect(() => {
    fetchRecipe()
  }, [])
  /*-----------------------*/
  return (
    <>
      <div className="recipeDetails">
        <div className="right">
          <img src={recipe.image} />
        
        </div>
        <div className="left">
          <h1>{recipe.name}</h1>
        <div className="rating">
          <span>{recipe.rating} ({recipe.reviewCount} reviews)</span>
           </div>
          <div className="info">
          <p>Prep Time: {recipe.prepTimeMinutes} mins</p>
          <p>Cook Time: {recipe.cookTimeMinutes} mins</p>
          <p>Servings: {recipe.servings}</p>
          <p>Difficulty: {recipe.difficulty}</p>
          <p>Cuisine: {recipe.cuisine}</p>
          <p>Calories: {recipe.caloriesPerServing} kcal per serving</p>
        </div>
        <section className="instructions">
          <h2>Instructions:</h2>
          <ol>
            {recipe.instructions && recipe.instructions.map((step, i) => (<li key={i}>{step}</li>))}
          </ol>
        </section>
        <button><Link to="/AllRecipes">Back to all recipes</Link></button>
      </div>
        </div>
    </>
  )
}