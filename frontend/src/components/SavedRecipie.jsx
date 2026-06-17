import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import{ Link} from "react-router-dom"

export const SavedRecipie = () => {
  const [savedRecipies, setSavedRecipies] = useState([])
  const userId = window.localStorage.getItem("id")

  useEffect(() => {
    axios.get(`http://localhost:5000/recipie/user-recipies/${userId}`)
    .then(recipies => {
        setSavedRecipies(recipies.data)
    }).catch(err => console.log(err))
  },[])
  return (
    <div className='d-flex justify-content-center'>
      <div>
         <h2> saved Recipes</h2>
         {savedRecipies.map(recipe => (
          <div className="mt-4 p-3 border" key={recipe._id}>
            <Link to={`/recipie-detail/${recipe._id}`} className='text-decoration-none'>
                 <h3>{recipe.name}</h3>
            </Link>
            <img src={recipe.imageUrl} alt="recipe"/>
          </div>
         ))}
      </div>
    </div>
  )
}
