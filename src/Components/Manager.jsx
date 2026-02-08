import React, { useEffect, useState, } from 'react'
import { useRef } from 'react'
import { ToastContainer, toast, Flip } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }

    }, [])

    const copyText = (text) => {
        toast.success('Copied to clipboard!', {
            position: "top-right",
            autoClose: 900,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Flip,
        });

        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {

        passwordref.current.type = "text"
        console.log(ref.current.src)
        if (ref.current.src.includes("/icons/eyecross.png")) {
            ref.current.src = "/icons/eye.png"
            passwordref.current.type = "password"
        }
        else {
            ref.current.src = "/icons/eyecross.png"
            passwordref.current.type = "text"
        }
    }
    const savePassword = () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            console.log(...passwordArray, form)
            setform({ site: "", username: "", password: "" })
            toast.success('Added!', {
                position: "top-right",
                autoClose: 900,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Flip,
            });
        }
        else {
            toast('Invalid Input!');
        }
    }

    const deletePassword = (id) => {
        let c = confirm("Are You Sure?")
        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            console.log("Deleting password with id", id)
            toast.success('Deleted!', {
                position: "top-right",
                autoClose: 900,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Flip,
            });
        }
    }

    const editPassword = (id) => {
        setform(passwordArray.filter(i => i.id === id)[0])
        setPasswordArray(passwordArray.filter(item => item.id !== id))
        // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        console.log("Editing password with id", id)
        toast.success('editing...', {
            position: "top-right",
            autoClose: 900,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Flip,
        });
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }



    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={900}
                hideProgressBar={false}
                newestOnTop
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Flip"
            />
            <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
            <div className='bg-slate-400 w-full max-w-4xl p-4 md:p-7  py-2 mx-auto rounded-2xl min-h-[74vh] '>
                <h1 className='font-bold text-center'><span className='text-red-500 text-2xl'> &sum; </span> <span className='text-xl text-white'>Pass</span><span className='text-black text-xl '> &part;y</span></h1>
                <p className='text-lime-300 text-lg text-center'>Your own Password Manager</p>
                <div className='text-black flex flex-col p-4 gap-5 items-center w-full max-w-xl mx-auto'>
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='bg-white rounded-full border border-purple-400 w-full p-3 py-1' type="text" name="site" id="Site" />
                    <div className='flex rounded-full w-full gap-4 '>
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='bg-white rounded-full border border-purple-400 w-full p-3 py-1' type="text" name="username" id="Username" />
                        <div className='relative'>
                            <input ref={passwordref} value={form.password} onChange={handleChange} placeholder='Enter Password' className='bg-white rounded-full border border-purple-400 w-full p-5 py-1' type="password" name="password" id="Password" />
                            <span className='absolute  right-[2px]  top-[4px] cursor-pointer ' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={26} src="/icons/eye.png" alt="" />
                            </span>

                        </div>
                    </div>
                    <button onClick={savePassword} className=' text-black font-semibold  flex justify-center items-center bg-indigo-300 rounded-full px-1 py-1 w-fit hover:bg-indigo-400 gap-1
                    border border-purple-500'>
                        <lord-icon
                            src="https://cdn.lordicon.com/vjgknpfx.json"
                            trigger="hover"
                            stroke="bold"
                            state="hover-swirl"
                            colors="primary:#848484,secondary:#8930e8"
                        >
                        </lord-icon>

                        Add Password</button>

                </div  >
                <div className='passwords' >
                    <h2 className='font-semibold text-2xl py-3 px-15'>Your Password</h2>
                    {
                        passwordArray.length === 0 && <div> No passwords saved yet. </div>

                    }
                    {
                        passwordArray.length != 0 &&

                        <div className="mt-2 mb-10">
                            <table className=" table-auto w-full bg-slate-600 text-white font-semibold rounded-t-xl overflow-hidden max-w-6xl mx-auto  ">
                                <thead className='bg-slate-800 text-white '>
                                    <tr>
                                        <th className='py-2'>Site</th>
                                        <th className='py-2'>Username</th>
                                        <th className='py-2'>Passwords</th>
                                        <th className='py-2'>Actions</th>

                                    </tr>
                                </thead>
                                <tbody>
                                    {passwordArray.map((item, index) => {
                                        return <tr key={index}>
                                            <td className='py-2 border border-white text-center w-32'><a href={item.site} target='_blank' >  {item.site}</a>
                                                <span className='lordiconcopy cursor-pointer ' onClick={() => { copyText(item.site) }}>
                                                    <lord-icon
                                                        style={{ width: "20px", height: "20px", paddingTop: "5px", paddingLeft: "5px" }}
                                                        src="https://cdn.lordicon.com/lcvlsnre.json"
                                                        trigger="hover"
                                                        colors="primary:#c69cf4,secondary:#8930e8"
                                                    >
                                                    </lord-icon>
                                                </span>
                                            </td>
                                            <td className='py-2 border border-white text-center w-32'>{item.username}
                                                <span className='lordiconcopy cursor-pointer ' onClick={() => { copyText(item.username) }}>
                                                    <lord-icon
                                                        style={{ width: "20px", height: "20px", paddingTop: "5px", paddingLeft: "5px" }}
                                                        src="https://cdn.lordicon.com/lcvlsnre.json"
                                                        trigger="hover"
                                                        colors="primary:#c69cf4,secondary:#8930e8"
                                                    >
                                                    </lord-icon>
                                                </span>
                                            </td>
                                            <td className='py-2 border border-white text-center w-32'>{item.password}
                                                <span className='lordiconcopy cursor-pointer ' onClick={() => { copyText(item.password) }}>
                                                    <lord-icon className="'cursor-pointer"
                                                        style={{ width: "20px", height: "20px", paddingTop: "5px", paddingLeft: "5px" }}
                                                        src="https://cdn.lordicon.com/lcvlsnre.json"
                                                        trigger="hover"
                                                        colors="primary:#c69cf4,secondary:#8930e8"
                                                    >
                                                    </lord-icon>
                                                </span>

                                            </td>
                                            <td className='py-2 border border-white text-center w-32'>
                                                <span className='cursor-pointer mx-4' onClick={() => { editPassword(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/exymduqj.json"
                                                        trigger="hover"
                                                        state="hover-line"
                                                        colors="primary:#c69cf4,secondary:#a866ee"
                                                        style={{ width: "22px", height: "22px" }}>
                                                    </lord-icon>
                                                </span>
                                                <span className='cursor-pointer mx-2 ' onClick={() => { deletePassword(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/jzinekkv.json"
                                                        trigger="morph"
                                                        state="morph-trash-in"
                                                        colors="primary:#c69cf4,secondary:#a866ee"
                                                        style={{ width: "22px", height: "22px" }}>
                                                    </lord-icon>
                                                </span>

                                            </td>
                                        </tr>

                                    })}


                                </tbody>
                            </table>
                        </div>}
                </div>
            </div >
        </>
    )
}

export default Manager
