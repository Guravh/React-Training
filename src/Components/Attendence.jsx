import React, { useState } from 'react'
import Header from './Header'
import Button from './Button'

const Attendence = ({data}) => {
    const [attendence,setAttendence]=useState(false);
    const handleClick=(()=>{
        setAttendence((prev)=>{
            return prev ? false : true;
        })
    })
    console.log(attendence);
    
  return (
    <div>
      <Header data={{title : "Student Attendence Toggle"}}/>
      <p style={{color: `${attendence ? "green" : "red"} `}}>{data.name} <span>{`${attendence ? "present" : "absent"}`}</span></p> <Button data={{txt:"Toggle Attendence", handleClick }}/>
    </div>
  )
}

export default Attendence
