import React from 'react'
import RightcardContent from './RightcardContent'

const RightCard = (props) => {
  return (
       <div className="shrink-0 overflow-hidden relative w-75 rounded-2xl">
      <img
        className="h-full w-full"
        src={props.image}
        alt=""
      />
      <RightcardContent name={props.name} />
    </div>
  )
}

export default RightCard
