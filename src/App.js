import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Home from './components/Home/Home';
import Layout from './components/Layout/Layout';
import About from './components/About/About';
import Portfolio from './components/Portfolio/Portfolio';
import Contact from './components/Contact/Contact';
import { useEffect } from 'react';


const router = createBrowserRouter([
  {
    path: "", element: <Layout />, children: [
      { path: "home", element: <Home /> },
      { path: "", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <h2 className='vh-100 d-flex justify-content-center mb-0 align-items-center bg-info text-black'>error404</h2> }
    ]
  }
]);

function App() {
  // useEffect(()=>{
  //   console.log("end");

  // } ,[] );

  return <>
    <RouterProvider router={router} />
  </>
}

export default App;
