import React from 'react'

const Navbar = () => {
    return (
        <nav className="bg-slate-600 flex justify-between items-center px-4 mycontainer text-white font-semibold">
            <div className="logo font-bold "><span className='text-red-500 text-2xl'> &sum; </span> <span className='text-xl'>Pass</span><span className='text-black text-xl '> &part;y</span></div>
            <ul >
                <li className='flex gap-4'>
                    <a href="/">Home</a>
                    <a href="/">About</a>
                    <a href="/">Contact Us</a>

                </li>
            </ul>
            <a href="https://github.com/jaikumar15170" target="_blank" rel="noopener noreferrer" className='text-white bg-emerald-500  my-0 mx-0 rounded-3xl flex gap-2 justify-between items-center outline-1 outline-white cursor-pointer '>

                <img className='w-10 p-1  ' src="icons/github.svg" alt="" />
                <span className='font-semibold px-2 py-1'>GitHub</span>

            </a>
        </nav>
    )
}

export default Navbar
