import React from 'react'
import Attendence from '../Components/Attendence'
import Tracker from '../Components/Tracker'
import Input from '../Components/Input'
import Effect from '../Components/Effect'

const Home = () => {
  return (
    <div>
      <Attendence data={{name:"Amit"}}/>
      <hr />
      <br />
      <br />
      <Tracker/>
      <hr />
      <br />
      <br />
      <Input/>
      <hr />
      <br />
      <br />
      <Effect/>
    </div>
  )
}

export default Home
