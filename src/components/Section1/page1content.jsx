import React from 'react'
import LeftContent from './leftcontent'
import RightContent from './rightcontent'

const page1content = (props) => {
  return (
    <div className='flex gap-10 items-center w-full bg-gray-200 rounded-t-3xl'>
      <LeftContent />
      <RightContent shoes={props.shoes} />
    </div>
  )
}

export default page1content
