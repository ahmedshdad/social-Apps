import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/Navbar/Navbar"
import Layout from "./components/layout/Layout"
// import { Home, Login } from "iconsax-reactjs"
import Home from './pages/Home/Home';
import Login from './pages/login/Login';
import Register from './pages/register/Register';
import Profile from "./pages/profile/Profile";
import ProutectedRouter from "./components/protectedRouter/ProutectedRouter";
import GuestRoute from "./components/guestRoute/GuestRoute";
import TokenProvider from "./context/token.context";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Details from "./pages/Details/Details";


const routs = createBrowserRouter([

  {
    path: '', element: <ProutectedRouter><Layout /></ProutectedRouter>, children: [

      { path: '/home', element: <Home /> },
      { path: '/', element: <Home /> },
      { path: '/profile', element: <Profile /> },
      
      { path: '/details/:id', element: <Details/> },
      

    ]
  },

  {
    path: '', element: <GuestRoute ><Layout /></GuestRoute>, children: [



      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },

    ]
  }


])

const queryClient = new QueryClient()

function App() {


  return (
    <>
      <QueryClientProvider client={queryClient}>
        <TokenProvider>
          <RouterProvider router={routs} />
          <Toaster />
        </TokenProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
