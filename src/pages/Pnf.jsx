import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className='w-full min-h-screen flex flex-col justify-center items-center bg-blue-50 text-gray-900 px-5'>

      <h1 className='text-9xl font-extrabold text-gray-800 mb-5'>404</h1>

      <p className='text-2xl md:text-3xl font-semibold mb-3'>Oops! Page Not Found </p>

      <p className='text-gray-600 text-center max-w-lg mb-8'>The page you are looking for doesn’t exist or may have been moved.</p>

      <Link to="/" className='bg-blue-600 hover:bg-blue-700 transition-all px-6 py-3 rounded-lg text-white font-semibold shadow-md'>Go Back Home</Link>
    </div>
  )
}

export default Pnf
