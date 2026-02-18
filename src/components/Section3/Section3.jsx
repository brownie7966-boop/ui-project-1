import React from 'react'

const Section3 = () => {
  return (
    <div className="h-screen bg-black text-white flex items-center justify-center overflow-hidden">
      {/* Main Container */}
      <div 
        className="bg-white mx-auto relative shadow-2xl flex justify-between items-center"
        style={{ 
          width: '92%', 
          height: '75vh', 
          borderRadius: '40px', 
          padding: '40px 70px' 
        }}
      >
        {/* Left Side Content */}
        <div className="flex-1 text-black max-w-md">
          <span className="bg-black text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
            Market Opportunity
          </span>
          
          <h2 className="font-black mt-8 mb-6 leading-tight tracking-tighter" style={{ fontSize: '2.8rem' }}>
            The <span style={{ backgroundColor: '#ccff00', padding: '0 12px', borderRadius: '12px' }}>opportunity</span>
          </h2>
          
          <p className="text-gray-500 text-sm leading-relaxed mb-10">
            Our deep experience in credit products and proprietary technologies positions us to build a unique platform for SMEs.
          </p>

          <div className="flex items-center gap-4 cursor-pointer group">
             <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-black group-hover:rotate-12 transition-all">!</div>
             <div className="bg-gray-100 px-6 py-3 rounded-full flex items-center gap-8 group-hover:bg-gray-200 transition-all">
                <span className="text-[10px] font-black text-gray-400 uppercase">Read More</span>
                <div className="bg-black rounded-full p-1">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
             </div>
          </div>
        </div>

        {/* Right Side: Image with Small Hover Cards */}
        <div className="flex-1 relative flex items-center justify-end h-full">
          <div className="relative" style={{ width: '450px', height: '400px' }}>
            
            {/* Main Image */}
            <div 
                className="absolute left-10 top-10 overflow-hidden shadow-xl"
                style={{ width: '280px', height: '320px', borderRadius: '35px', zIndex: 1 }}
            >
                <img 
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600" 
                    className="w-full h-full object-cover" 
                    alt="mountain" 
                />
            </div>

            {/* Neon Card (Top Right of Image) */}
            <div 
                className="absolute right-0 top-0 bg-[#ccff00] p-6 flex flex-col justify-between shadow-xl cursor-pointer hover:-translate-y-2 hover:rotate-2 transition-all duration-300"
                style={{ width: '170px', height: '170px', borderRadius: '35px', zIndex: 2 }}
            >
                <div className="bg-white/40 w-10 h-10 rounded-xl flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                </div>
                <p className="text-black font-black text-[9px] leading-tight uppercase">Retail to <br /> e-Tail Trends</p>
            </div>

            {/* Blue Card (Left Bottom of Image) */}
            <div 
                className="absolute left-0 bottom-0 bg-[#6366f1] p-6 flex flex-col justify-between shadow-2xl cursor-pointer hover:translate-y-2 hover:-rotate-2 transition-all duration-300"
                style={{ width: '170px', height: '170px', borderRadius: '35px', zIndex: 2 }}
            >
                <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>
                </div>
                <p className="text-white font-black text-[9px] leading-tight uppercase">Market <br /> Growth Segment</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Section3