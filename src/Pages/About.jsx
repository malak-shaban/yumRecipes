import React from 'react'

export default function About() {
  return (
    <>
        <div className="about">
                <p className='title'>Simple recipes made for <span>real, actual, everyday life.</span></p>
                <div className="aboutBody">
                    <div className="left">
                       <h3> Welcome to our cooking recipe page! Enjoy Your Healthy Delicious Food</h3>
                       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, dolor! Praesentium hic laborum beatae. Accusantium itaque rerum architecto minus ab ex possimus placeat nihil quis voluptas repellendus aperiam ipsa provident soluta aut, inventore eaque quos repudiandae esse culpa! Incidunt necessitatibus dicta dolores eveniet eligendi omnis beatae saepe aliquid! Corporis, repudiandae?</p>
                       <button><a href="AllRecipes">VIEW OUR RECIPES</a></button>
                    </div>
                    <div className="right">
                        <img src="hero-img.png" alt="" />
                    </div>
                </div>

            </div>
    </>
  )
}
