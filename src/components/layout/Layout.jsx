 import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../footer/Footer'
 
 export default function Layout() {
   return (
     <div>
       <Navbar/>
       <div className='bg-gray-300'>
        <div className="container">
        <Outlet/>
       </div>
       </div>




       <Footer/>
     </div>
   )
 }
 