import React from 'react'

const RightCardContent = ({ number, tag, color, imageUrl }) => {
  return (
    <div 
      className="relative group cursor-pointer shadow-md transition-all duration-500 hover:-translate-y-2 overflow-hidden shrink-0"
      style={{ 
        width: '200px',  // Mazeed chota kiya balance ke liye
        height: '320px', 
        borderRadius: '30px' 
      }}
    >
      <div className="absolute inset-0 bg-black">
        <img src={imageUrl} alt="img" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.9) 100%)' }}></div>
      </div>
      
      <div className="relative z-10 p-5 h-full flex flex-col justify-between text-white">
        <span className="w-8 h-8 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
          {number}
        </span>
        
        <div>
          <p className="text-[10px] leading-snug opacity-80 mb-3">Premium banking for you.</p>
          <div className={`flex justify-between items-center ${color} p-1.5 rounded-full px-3 transform group-hover:scale-105 transition-all`}>
            <span className="text-[8px] font-black uppercase">{tag}</span>
            <div className="bg-white/20 rounded-full p-1 font-bold">
               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightCardContent