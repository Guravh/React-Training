import React from 'react'

const Button = ({data}) => {
  return (
    <div>
      <button onClick={data.handleClick}>{data.txt}</button>
    </div>
  )
}

export default Button
