import React from 'react'
import Page1content from './Page1content'
import Navbar from './navbar'

const Section1 = (props) => {
  return (
    <div className="h-screen w-full">
      <Navbar/>
      <Page1content user={props.user}/>
    </div>
  )
}

export default Section1