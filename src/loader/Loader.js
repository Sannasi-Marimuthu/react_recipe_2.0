import React from 'react'
import './loader.scss'

const Loader = () => {
  return (
    <div className='loader' >
        <div className='animation'></div>
        <div className='title'>
            Recipes are loading, please wait...
        </div>

        {/* <img src='https://assets-v2.lottiefiles.com/a/91cc0ece-1150-11ee-b7cb-d3afb5c0c001/QNF78Uk4YE.gif'  style={{width:"20%", marginInline:"auto"}} /> */}
    </div>
  )
}

export default Loader