import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Root.jsx';
import People from './People.jsx';
import Header from './Header.jsx';
import ContactErrorPage from './ContactErrorPage.jsx';
import Users from './Users.jsx';


let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        path: '/'
        , element: <Header></Header>
      },
      {
        path: 'people'
        , element: <People></People>,
        errorElement: <ContactErrorPage />, // <-- specific to route
        loader: async () => {
          const res = await fetch('http://localhost:4000/people')
          return res.json()
        }

      },
      {
        path:'users',
        element:<Users></Users>,
        loader: ()=> fetch("http://localhost:4000/users")
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
