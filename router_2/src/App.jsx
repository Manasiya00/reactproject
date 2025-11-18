import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from './components/Layout'
import Profile from './components/Profile'
import Home from './components/Home'
import Prodects from './components/Prodects'
import Notfound from './components/Notfound'
import Ragister from './components/Ragister'
import Contact from './components/Contact'
import ProductDetail from './components/ProductDetail'
import Login from './components/Login'
import { ErrorBoundary } from "react-error-boundary"

function ErrorMessage(error) {
  return (<h1>Somthing is wrong</h1>)

}

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "profile", element: <Profile /> },
      { path: "product", element: <Prodects /> },
      { path: "ragister", element: <Ragister /> },
      { path: "contact", element: <Contact /> },
      { path: "products/:id", element: <ProductDetail /> },
      { path: "*", element: <Notfound /> },
      { path: "login", element: <Login /> }

    ],
  },
]);


function App() {
  return (
    <>
      <h1></h1>
      <ErrorBoundary FallbackComponent={ErrorMessage}>


        <RouterProvider router={routes} />

      </ErrorBoundary>
    </>
  )
}

export default App
