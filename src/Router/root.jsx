import React from 'react'
import Navbar from '../Shared/Navbar'
import Footer from '../Shared/footer'
import { Outlet } from 'react-router'

export default function Root() {
  return (
   <>
  <Navbar/>
  <div className='h-60vh'>
    <Outlet/>
  </div>
  <Footer/> 
   
   
   </>
  )
}
