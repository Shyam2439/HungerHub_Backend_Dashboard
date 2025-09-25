import React from 'react'
import { Link } from 'react-router-dom'

export const NotFound = () => {
  return (
    <>
    
    <div className='error-section'>
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you are looking for does not exist.</p>
    </div>

    <Link to ="/">
        <p>Go Back</p>
    </Link>
    
    </>
  )
}
 export default NotFound