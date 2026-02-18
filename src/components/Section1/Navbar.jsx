import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-12 py-8 bg-transparent">
      <div className="flex gap-10 items-center">
        <h2 className="text-white font-black text-2xl tracking-tighter cursor-pointer">Narbara.</h2>
        <div className="flex gap-6 text-gray-400 font-medium">
          {['ReactJS', 'Learn', 'Everything'].map((item) => (
            <span key={item} className="hover:text-white transition-all cursor-pointer text-sm uppercase tracking-widest px-4 py-2 hover:bg-white/10 rounded-full">
              {item}
            </span>
          ))}
        </div>
      </div>
      <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-110 active:scale-95 shadow-[0_0_20px_rgba(79,70,229,0.4)]">
        Exit Program
      </button>
    </nav>
  )
}

export default Navbar