import React from 'react'
import RightCard from './RightCard'

const rightcontent = (props) => {
  return (
    <div className='w-1/2 h-98 p-2 gap-5 flex overflow-x-auto flex-nowrap'>
      {props.shoes.map(function(elem) {
        return <RightCard name={elem.name} image={elem.image}/>
      })}
    </div>
  )
}

export default rightcontent
