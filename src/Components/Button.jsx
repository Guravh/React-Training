import React from 'react'

const Button = ({props}) => {
  return (
    <>
    <br />
    <button onClick={props.handleClick} style={{cursor:"pointer" , padding:".5rem"}}>{props.txt}</button>
    </>
  )
}

export default Button