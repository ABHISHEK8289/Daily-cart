import React from 'react'
import { Link } from 'react-router-dom'


function Pnf() {
  return (
    <div style={{height:'80vh'}} className='d-flex justify-content-center align-items-center flex-column'>
      <h1 className='fw-bolder'></h1>
      <img width={'25%'} src="https://assets.dochipo.com/editor/animations/404-error/986fdadf-8dc2-4a46-aea7-8f9002ebaed0.gif" alt="page not found" />
      <h4>look like you're lost</h4>
      <p>the page you are looking is not available</p>
      <Link to={'/'} className='btn btn-success'>Back To Home</Link>

    </div>
  )
}

export default Pnf