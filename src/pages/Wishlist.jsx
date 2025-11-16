import React from 'react'
import { Card } from 'react-bootstrap'
import Header from '../components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartPlus, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'




function Wishlist() {
  return (
    <>
    <Header/>
    <div className='container py-5'>
      <div className="row my-5">
        <div className='col-md-2 mb-2'>
          <Card style={{ width: '18rem' }}>
      <Card.Img height={'250'} variant="top" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRUwD47LRfih9qsU97ooKiGvcpGtWf-JoWwg&s" />
      <Card.Body className='text-center'>
        <Card.Title>Card Title</Card.Title>
        <div className='d-flex justify-content-evenly my-1'>
          <button className='btn text-danger fs-4'> <FontAwesomeIcon icon={faHeartCircleXmark}/></button>
          <button className='btn text-danger fs-4'> <FontAwesomeIcon icon={faCartPlus}/></button>

        </div>
      </Card.Body>
    </Card>

        </div>
      </div>
    </div>

    </>
  )
}

export default Wishlist