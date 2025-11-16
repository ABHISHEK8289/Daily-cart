import React from 'react'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'


function View() {
  return (
    <>
    <Header/> 
    <div className='container py-5'>
      <div className="row my-5">
        <div className="col-md-6 text-center">
          <img className='img-fluid' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRUwD47LRfih9qsU97ooKiGvcpGtWf-JoWwg&s" alt="product" />
          <div className='d-flex justify-content-evenly mt-5'>
            <button className=" btn btn-primary">ADD TO WISHLIST</button>
            <button className=" btn btn-primary">ADD TO CART</button>
          </div>
        </div>
        <div className='col-md-6'>
          <h1 className='fw-bold'>Tittle</h1>
          <h3 className='text-danger fw-bolder'>$99</h3>
          <h4 >brand</h4>
          <h4 >catagory</h4>
          <h4>discripition</h4>

          <h5 className='my-3'>clint review</h5>
          <div className='border rounded p-3 shadow'>
            <p><span className='fw-bolder'>username:</span>message</p>
            <p>rating:number<FontAwesomeIcon icon={faStar} className='text-warning'/></p>
            

          </div>

        </div>
      </div>

    </div>
    </>
    
  )
}

export default View