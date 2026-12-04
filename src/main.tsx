import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import { Layout } from './components/Layout'
import Home from './pages/Home'

const Products = lazy(() => import('./pages/Products'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const About = lazy(() => import('./pages/About'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Careers = lazy(() => import('./pages/Careers'))
const NotFound = lazy(() => import('./pages/NotFound'))

const s = (el: React.ReactNode) => <Suspense fallback={<div className="min-h-screen bg-bone" />}>{el}</Suspense>

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/home', element: <Navigate to="/" replace /> },
      { path: '/products', element: s(<Products />) },
      { path: '/products/:line', element: s(<Products />) },
      { path: '/product/:id', element: s(<ProductPage />) },
      { path: '/aboutus', element: s(<About />) },
      { path: '/about', element: <Navigate to="/aboutus" replace /> },
      { path: '/gallery', element: s(<Gallery />) },
      { path: '/careers', element: s(<Careers />) },
      { path: '*', element: s(<NotFound />) },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
