import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-600 flex flex-col justify-between items-center w-full py-0 '>
            <div className="logo font-bold "><span className='text-red-500 text-2xl'> &sum; </span> <span className='text-xl text-white'>Pass</span><span className='text-black text-xl '> &part;y</span>
            </div>
            <div className='flex justify-center items-center font-semibold '>
                created with <img className='w-7 mx-2 ' src="icons/heart.png" alt="" />  By jai
            </div>
        </div>
    )
}

export default Footer
