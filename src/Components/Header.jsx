import React from 'react'

const Header = ({data}) => {
  return (
    <div>
        <h1>
            {data.Title ? data.Title +" "+ "Details" : "Student Card"}
        </h1>
    </div>
  )
}

export default Header