import { faFacebook, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faTwitch } from '@fortawesome/free-brands-svg-icons/faTwitch'
import { faArrowRight, faEnvelope, faMobile, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'



function Footer() {
  return (
    <div style={{height:'300px'}} className='bg-warning d-flex justify-content-center align-items-center flex-column text-light '>
      <div className='d-flex justify-content-evenly w-100'>
        <div style={{width:'300px'}} className='intro'>
          <h3>
            <FontAwesomeIcon icon={faTruckFast}/>DAILY-CART
          </h3>
          <p>Designed and built with all the love in the world by
the Luminar team with the help of our
contributors.


Code licensed Luminar, docs CC BY 3.0.


Currently v5.3.2.</p>
        </div>
        <div className='links d-flex justify-content-between flex-column'>
          <h3>links</h3>
          <Link to={'/'} className='text-decoration-none text-light'>home</Link>
           <Link to={'/'} className='text-decoration-none text-light'>Wishlist</Link>
            <Link to={'/'} className='text-decoration-none text-light'>CART</Link>
        </div>
          <div className='links d-flex justify-content-between flex-column'>
          <h3>GUIDES  </h3>
          <a href to={'https://github.com/react-bootstrap'} className='text-decoration-none text-light'>React</a>
           <a href={'https://react-bootstrap.netlify.app/'} className='text-decoration-none text-light'>BOOTSTRAP-REACT</a>
            <a href={'https://react-redux.js.org/'} className='text-decoration-none text-light'>REACT-REDUX</a>
        </div>
        <div className="d-flex flex-column">
          <h3>CAONTACT US</h3>
          <div className='d-flex'>
            <input type="text" placeholder='email here'className='form-control'/>
            <button className='btn'><FontAwesomeIcon icon={faArrowRight} className='text-light'/></button>

          </div>
          <div className=' mt-5 d-flex justify-content-between'>
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faTwitch} />
            <FontAwesomeIcon icon={faWhatsapp} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faEnvelope} />
            <FontAwesomeIcon icon={faMobile} />

            

            


          </div>
        </div>
      </div>
      <p className='fw-bolder'>Copyright @ July 2024 Batch, Daily Cart. Built with React Redux. </p>
      
     

    </div>
  )
}

export default Footer