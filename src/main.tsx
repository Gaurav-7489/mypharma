import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import "@fontsource-variable/fraunces/full.css"
import "@fontsource-variable/fraunces/full-italic.css"
import "@fontsource-variable/instrument-sans"
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import { Layout } from './components/Layout'
import Home from './pages/Home'

import Products from './pages/Products'
import ProductPage from './pages/ProductPage'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Careers from './pages/Careers'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/home', element: <Navigate to="/" replace /> },
      { path: '/products', element: <Products /> },
      { path: '/products/:line', element: <Products /> },
      { path: '/product/:id', element: <ProductPage /> },
      { path: '/aboutus', element: <About /> },
      { path: '/about', element: <Navigate to="/aboutus" replace /> },
      { path: '/gallery', element: <Gallery /> },
      { path: '/careers', element: <Careers /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
