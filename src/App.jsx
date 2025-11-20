import React from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import Layout from './Pages/Layout'
import Home from './Pages/Home';
import About from './Pages/About';
import AllRecipes from './Pages/AllRecipes';
import SingleRecipe from './Pages/SingleRecipe'
import Contact from './Pages/Contact';


let lay = createBrowserRouter([{
  path:"",element: <Layout />,
  children: [
    {index:true, element : <Home />},
    { path: 'About', element: < About /> },
    { path: 'AllRecipes', element:< AllRecipes/>},
  { path: 'recipe/:id', element:< SingleRecipe/>},    
  { path: 'contact', element:< Contact/>},    
  ],

}])

export default function App() {
  return (
    <>
      <RouterProvider router={lay}></RouterProvider>

    </>
  );
}
