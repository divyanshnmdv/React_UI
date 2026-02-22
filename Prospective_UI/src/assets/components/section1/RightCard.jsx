import React from 'react'
import RightcardContent from './RightcardContent'

const RightCard = (props) => {
  return (
    <div className=' w-80 rounded-4xl relative overflow-hidden bg-black shrink-0'>
        <img  className='h-full w-full object-cover' src={props.img} alt="image "/>
        <RightcardContent color={props.color} id={props.id} tag={props.tag} intro={props.intro}/>
    </div>
  )
}

export default RightCard