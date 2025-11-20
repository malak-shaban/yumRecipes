import React from 'react'
import { useState, useEffect } from 'react'
import RecipesCard from './../Components/RecipesCard';
export default function AllRecipes() {
  /*-------------------------------------------*/
  let [recipes, setRecipes] = useState([]);
  async function fetchRecipes() {
    let res = await fetch('https://dummyjson.com/recipes');
    let data = await res.json();
    setRecipes(data.recipes);
  }
  useEffect(() => {
    fetchRecipes();
  }, [])
  /*--------------------------------------------*/
  let [search, setSearch] = useState('');
  async function searchRecipes(value) {
    setSearch(value);
    if (value.trim() === '') {
      fetchRecipes();
      return;
    }
    let res = await fetch(`https://dummyjson.com/recipes/search?q=${value}`);
    let data = await res.json();
    setRecipes(data.recipes);
  }
  /*-----------------------------------------------------*/
  return (
    <>
      <section className="allRecipes">
        <h2 className='title'>ALL <span>RECIPES</span></h2>
        <div className="input">
          <input onChange={(e) => searchRecipes(e.target.value)} type="text" placeholder="Search by name" 
          value={search} className="searchInput" />
        </div>
        <div className="Recipes">
          {
            recipes.map((ele, index) => {
              return (
                <RecipesCard key={ele.id} recipe={ele} />
              )
            })
          }
        </div>
      </section>
    </>
  )
}
