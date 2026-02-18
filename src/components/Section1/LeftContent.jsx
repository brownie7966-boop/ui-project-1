import React from 'react'

const LeftContent = () => {
  return (
    <div className="flex-1 text-black max-w-md">
      <span className="bg-black text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">
        Target Audience
      </span>
      
      <h2 
        className="font-black mt-6 mb-4 leading-[1.1] tracking-tighter"
        style={{ fontSize: '2.8rem' }} // Size chota kiya taake fit aye
      >
        Prospective <br /> customer <br /> segmentation
      </h2>
      
      <p className="text-gray-500 text-sm leading-relaxed mb-8 font-medium">
        Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups.
      </p>
      
      <div 
        className="border-2 border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer group"
        style={{ width: '60px', height: '60px' }}
      >
        <svg className="w-6 h-6 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
          <path d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"></path>
        </svg>
      </div>
    </div>
  )
}

export default LeftContent