import React from 'react'
import Navbar from './Navbar'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Section1 = () => {
  return (
    <div className="h-screen bg-black text-white overflow-hidden flex flex-col">
      <Navbar />
      
      {/* Main Container: Fixed to screen height */}
      <div 
        className="mx-auto bg-white flex justify-between items-center relative shadow-2xl"
        style={{ 
          width: '92%',
          height: '75vh', // screen ka 75% hissa lega
          borderRadius: '40px',
          padding: '40px 60px',
          marginTop: '10px'
        }}
      >
        <div className="relative z-10 w-full flex justify-between items-center gap-10">
          <LeftContent />
          <RightContent />
        </div>

        {/* Subtle Background Glow */}
        <div 
          className="absolute top-0 right-0 rounded-full blur-[100px] opacity-10"
          style={{ width: '300px', height: '300px', background: '#4f46e5', pointerEvents: 'none' }}
        ></div>
      </div>
    </div>
  )
}

export default Section1