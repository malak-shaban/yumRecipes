import React from 'react'
import { Link } from 'react-router-dom';

export default function RecipesCard(props) {
    let { recipe } = props;
    return (
        <>

            <div className="recipesCard">
                <img src={recipe.image} alt={recipe.name} />
                <div className="card-body">
                    <h3>{recipe.name}</h3>
                    <p>{recipe.rating} ({recipe.reviewCount} reviews)</p>
                    <p>Prep: {recipe.prepTimeMinutes} mins | Cook: {recipe.cookTimeMinutes} mins</p>
                    <p>Serves: {recipe.servings} | Difficulty: {recipe.difficulty}</p>
                    <button className="btn">
                        <Link to={`/recipe/${recipe.id}`}>VIEW DETAILS</Link>
                    </button>
                </div>
            </div>

        </>
    )
}
