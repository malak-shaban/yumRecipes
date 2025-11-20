import React from 'react'

export default function Header() {
  return (
    <>
    <div className="header">
        <div className="logo"><a href="">YUM RECIPES</a> </div>
        <ul className='menu'>
            <li><a href="/">HOME</a></li>
            <li><a href="About">ABOUT</a></li>
            <li><a href="AllRecipes">RECIPES</a></li>
            <li><a href="Contact">CONTACT</a></li>
        </ul>
    </div>
    </>
  )
}
