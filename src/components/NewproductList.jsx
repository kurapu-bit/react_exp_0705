import React from 'react'

const NewproductList = ({name,price,stock}) => {
  return (
    <div>
        <p>{name}</p>
        <p>{price}円</p>
        <p>{stock} 個</p>
    </div>
  )
}

export default NewproductList