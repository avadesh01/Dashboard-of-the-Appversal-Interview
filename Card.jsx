import React from 'react'
import './Card.css'
const Card = (props) => {
  return (
    <>
    <div className='cardName'>
      <h4>{props.title}</h4>
      <p>{props.value}</p>
    </div>
    
    
    </>
  )
}

export default Card
