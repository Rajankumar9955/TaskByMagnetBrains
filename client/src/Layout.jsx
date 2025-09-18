import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './pages/Navbar'
const  Layout=()=> {
  return (
    <>
    <div className='flex flex-col items-center justify-center h-auto'>
      <Navbar />
      <section className='md:w-full w-full h-full md:h-auto p-2 rounded-xl'>
        <Outlet />
      </section>
    </div>
    </>
  )
}

export default Layout;