import { Clock, Search } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div className='grid grid-cols-3 w-full'>
        <div className='flex items-center font-bold gap-2'>
            <Clock size={28}/>
            <span>TimeSpot</span>
        </div>
        <div className='flex items-center gap-2 w-full justify-end'>
            <Search size={18} color='#999'/>
            <input className='focus:outline-none w-full' placeholder='Search'/>
        </div>
        <div className='flex items-center gap-2 w-full justify-end'>
            <button className='px-4 py-2'>Log In</button>
            <button 
            className='px-4 py-2 bg-black text-white rounded-full'>
                Get The App</button>
        </div>
    </div>
  )
}

export default Header