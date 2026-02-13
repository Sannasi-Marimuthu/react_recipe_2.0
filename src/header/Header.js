import React from 'react'
import './header.scss'
import Search from '../search/Search'
const Header = () => {
  return (
    <div  className='header' >
        <div className='title'>
            Recipe App
        </div>

        {/* Search Bar */}
        <Search />

    </div>
  )
}

export default Header