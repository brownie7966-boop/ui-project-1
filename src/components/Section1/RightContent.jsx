import React from 'react'
import RightCardContent from './RightCardContent'

const RightContent = () => {
  return (
    <div className="flex gap-5 items-center justify-center">
      <RightCardContent 
        number="1" tag="Satisfied" color="bg-blue-600" 
        imageUrl="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" 
      />
      <RightCardContent 
        number="2" tag="Underserved" color="bg-indigo-600" 
        imageUrl="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400" 
      />
      <RightCardContent 
        number="3" tag="Underbanked" color="bg-lime-500" 
        imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" 
      />
    </div>
  )
}

export default RightContent