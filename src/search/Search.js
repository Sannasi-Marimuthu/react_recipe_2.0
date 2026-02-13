import React, { useState } from 'react'
import './search.scss'

const Search = () => {

    const [searchBar, setSearchBar] = useState('')


    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(searchBar)
        setSearchBar('')
    }

  return (
    <div className='searchBar'>
        <form onSubmit={handleSubmit} >
            <input type="text" placeholder='Search for a recipe' value={searchBar} onChange={e=>setSearchBar(e.target.value)}/>

            <button type='submit'>Search</button>
        </form>
       
        <img src="https://png.pngtree.com/png-clipart/20231004/original/pngtree-cancel-button-png-image_13094411.png" alt="cancel" className='cancelImg' />
       
    </div>
  )
}

export default Search