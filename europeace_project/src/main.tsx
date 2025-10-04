import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home';
import Video from './pages/Video';
import Texter from './pages/Texter';
import OmOss from './pages/OmOss';
import Tacksamhet from './pages/Tacksamhet';
import Integritet from './pages/Integritet';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/home/*",
    element: <Home />,
  },
  {
    path: "/video",
    element: <Video />,
  },
  {
    path: "/texter",
    element: <Texter />,
  },
  {
    path: "/info",
    element: <OmOss />,
  },
  {
    path: "/krediter",
    element: <Tacksamhet />,
  },
  {
    path: "/integritet",
    element: <Integritet />,
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
