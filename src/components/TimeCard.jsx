import React from 'react'

const TimeCard = ({city,onClick,selected}) => {
  return (
    <button onClick={onClick} className={selected?'bg-red-500 border-[1.3px] border-black p-5':'bg-white border-[1.3px] border-black p-5'}>{city}</button>
  )
}

export default TimeCard