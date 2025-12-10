import React from 'react'

const Navbar = () => {
  return (
    <div className='fixed w-full h-16 bg-neutral-100/3 z-50 border-b-[3px] border-b-neutral-400/15 flex items-center'>
     <a className='text-2xl font-bold pl-5 bg-gradient-to-r from-fuchsia-500 via-purple-500 via-indigo-400 to-cyan-300 bg-clip-text text-transparent'>NeoPlay</a>
    </div>
  )
}

export default Navbar