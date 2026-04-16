import React, { useEffect, useState } from 'react'
import Button from './Button';

const Effect = () => {
    const[count,setCount]=useState(0);
    // useEffect(()=>{
    //     console.log('runs on every render');
    // })
    useEffect(()=>{
        console.log('runs when count changes');
    },[count])
    const handleClick = (()=>{
        setCount((prev)=>{
            return prev + 1
        })
    })
  return (
    <div>
        <p>{count}</p>
      <Button data={{txt:"Increase" , handleClick : handleClick}}/>
    </div>
  )
}

export default Effect
