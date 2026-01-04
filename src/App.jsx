import { useState } from 'react';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AppLayout from './layout/AppLayout.jsx';
import GifProvider from './context/GifContext.jsx';
import SearchPage from './pages/Search.jsx';
import Category from './pages/Category.jsx';
import GifPage from './pages/SingleGif.jsx';
import Favorites from './pages/Favorites.jsx';



const router = createBrowserRouter([
  {
    element: <AppLayout/>,
    children: [
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/:category',
        element: <Category/>
      },
      {
        path:'/search/:query',
        element: <SearchPage/>
      },
      {
        path:'/:type/:slug',
        element: <GifPage/>
      },
      {
        path:'/:category/:slug',
        element: <GifPage/>
      },
      {
        path:'/favorites',
        element: <Favorites/>
      },

    ]
  },

])

function App() {

  return (
    <GifProvider>
    <RouterProvider router={router}/>
    </GifProvider>
  )
}

export default App
