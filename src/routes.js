import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';


const router = createBrowserRouter ([
  {
    path:"/",
    element: <App />
  },
  {
    path:"/about",
    element: <h1>About Page</h1>
  }
])

const MyRoutes = () => {
  return (
    <RouterProvider router={router}  />
  )
}

export default MyRoutes;