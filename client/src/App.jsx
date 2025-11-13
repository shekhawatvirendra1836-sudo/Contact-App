import AddUser from './adduser/Adduser';
import './App.css'
import User from './getuser/User'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import UpdateUser from './updateuser/Update.jsx';

function App() {

  const route = createBrowserRouter([
    {
      path:"/",
      element: <User />
    },
    {
      path:"/adduser",
      element: <AddUser/>
    },
    {
      path: "/update/:id",
      element: <UpdateUser/>,
    },
  ])

  
  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
