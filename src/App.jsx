import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from './component/Home'
import Navbar from './component/Navbar'
import Paste from './component/Paste'
import Viewpaste from './component/Viewpaste'
const router=createBrowserRouter(
  [{
      path:"/",
      element:
      <div className="flex flex-col w-full h-full">
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:"/pastes",
      element: <div className="flex flex-col w-full h-full">
      <Navbar/>
      <Paste/>
    </div>
    },
    {
      path:"/pastes/:id",
      element: <div className="flex flex-col w-full h-full">
      <Navbar/>
      <Viewpaste/>
    </div>,
    }]
);

function App() {
  const [count, setCount] = useState(0)

  return (
  <RouterProvider router={router}/>
      )
}

export default App
