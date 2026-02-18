import React from 'react'

const Section2 = () => {
  return (
    <div className="min-h-screen bg-black text-white py-10 flex items-center justify-center">
      {/* Main White Container */}
      <div 
        className="bg-white mx-auto relative shadow-2xl overflow-hidden"
        style={{ 
          width: '92%', 
          minHeight: '75vh', 
          borderRadius: '40px', 
          padding: '50px 70px' 
        }}
      >
        {/* Header Tag */}
        <div className="flex justify-between items-center mb-10">
          <span className="bg-black text-white px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
            Market Trends
          </span>
          <span className="text-gray-400 text-[10px] font-bold tracking-widest uppercase italic">
            Digital Banking Platform
          </span>
        </div>

        <div className="flex justify-between gap-16">
          {/* LEFT SIDE: Text and Stats Cards */}
          <div className="flex-1 text-black">
            <h2 className="font-black leading-tight tracking-tighter mb-6" style={{ fontSize: '2.5rem' }}>
              E-com market is expected <br /> 
              to exceed <span className="bg-[#ccff00] px-2 rounded-lg text-black">$300B</span> in 2027
            </h2>
            
            <p className="text-gray-500 text-sm mb-10 max-w-sm">
              In India MSME contribution to falling sales is expected to grow between 15-20% annually to reach US$150Bn by FY 2027.
            </p>

            {/* Two Mini Stats Cards */}
            <div className="flex gap-4">
              {/* Card 1 */}
              <div className="bg-indigo-600 w-40 h-40 rounded-3xl p-5 text-white flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute right-3 top-3 bg-white/20 p-2 rounded-full group-hover:bg-white group-hover:text-indigo-600 transition-all cursor-pointer">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                 </div>
                 <h3 className="text-3xl font-black mt-10">26.7%</h3>
                 <p className="text-[10px] opacity-80 leading-tight">Expected annual growth of e-com market size</p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#ccff00] w-40 h-40 rounded-3xl p-5 text-black flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute right-3 top-3 bg-black/10 p-2 rounded-full group-hover:bg-black group-hover:text-white transition-all cursor-pointer">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                 </div>
                 <h3 className="text-3xl font-black mt-10">25%</h3>
                 <p className="text-[10px] opacity-70 leading-tight">E-com share of the organized retail in 2023</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Bar Chart UI */}
          <div className="flex-1 flex flex-col justify-end">
            <div className="relative border-l-2 border-b-2 border-gray-100 h-64 flex items-end justify-between px-4 pb-2">
              {/* Simple Bars representing the chart */}
              {[40, 60, 45, 80, 100, 130, 160, 210].map((height, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div 
                    className="bg-black rounded-t-lg transition-all duration-1000 hover:bg-indigo-600 cursor-pointer" 
                    style={{ width: '12px', height: `${height}px` }}
                  ></div>
                  <span className="text-[8px] text-gray-400 font-bold">{2020 + i}</span>
                </div>
              ))}
              
              {/* Floating Label */}
              <div className="absolute -top-10 right-10 bg-black text-white px-3 py-1 rounded-full text-[8px] font-bold">
                $31.75 Bn
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section2