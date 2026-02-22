import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1content = (props) => {
  return (
    <div className='pb-16 pt-6 d flex justify-between items-center'>
      <LeftContent/>
      <RightContent user={props.user}/>
    </div>
  )
}

export default Page1content