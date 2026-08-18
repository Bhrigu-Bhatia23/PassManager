import React from 'react'
import { PlusIcon } from "@animateicons/react/lucide";
import favicon from "../assets/favicon.png";
import visible from "../assets/visible.png"
import hide from "../assets/hide.png";
import CopyIcon from "../components/CopyIcon";
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import Edit from "../components/Edit";
import Delete from "../components/Delete";
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000")
        let passwords = await req.json()
        setpasswordArray(passwords)
        console.log(passwords)
        // for local storage
        // let passwords = localStorage.getItem("passwords")
        // let passwordArray
        // if (passwords) {
        //     setpasswordArray(JSON.parse(passwords))
        // }
    }

    useEffect(() => {
        getPasswords()
    }, [])

    const passwordHide = () => {
        if (ref.current.src.includes("visible")) {
            ref.current.src = hide;
            passwordRef.current.type = "text";
        } else {
            ref.current.src = visible;
            passwordRef.current.type = "password"
        }
    }

    const savePassword = async () => {
        if (form.site.length && form.username.length && form.password.length) {

            await fetch("http://localhost:3000", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id: form.id })
            })

            // setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])

            // let res = await fetch("http://localhost:3000", {
            //     method: "POST",
            //     headers: {
            //         "Content-Type": "application/json"
            //     },
            //     body: JSON.stringify({ ...form, id: uuidv4() })
            // })
            const newPassword = {
                ...form,
                id: uuidv4()
            };

            setpasswordArray([...passwordArray, newPassword]);

            await fetch("http://localhost:3000", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newPassword)
            });
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            setform({ site: "", username: "", password: "" })
            toast.success("Password saved successfully! 🔐");
        }
        else {
            toast.error("Fields required")


        }
    }

    const deletePassword = async (id) => {
        toast(
            ({ closeToast }) => (
                <div>
                    <p className="mb-3 font-medium">Delete this password?</p>

                    <div className="flex gap-2">
                        <button
                            className="bg-red-500 text-white px-3 py-1 rounded"
                            onClick={() => {
                                const updated = passwordArray.filter(item => item.id !== id);
                                setpasswordArray(updated);
                                //localStorage.setItem("passwords", JSON.stringify(updated));

                                let res = fetch("http://localhost:3000", {
                                    method: "DELETE",
                                    headers: {
                                        "Content-Type": "application/json"
                                    },
                                    body: JSON.stringify({ id })
                                })

                                toast.success("Password deleted 🗑️");
                                closeToast();
                            }}
                        >
                            Yes
                        </button>

                        <button
                            className="bg-gray-600 text-white px-3 py-1 rounded"
                            onClick={closeToast}
                        >
                            No
                        </button>
                    </div>
                </div>
            ),
            {
                autoClose: false,
                closeOnClick: false,
                draggable: false,
            }
        );
    };

    const editPassword = (id) => {
        setform({ ...passwordArray.filter(item => item.id === id)[0], id: id });
        setpasswordArray(passwordArray.filter(item => item.id != id))
        toast.info("Editing password ✏️");
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text, type) => {
        navigator.clipboard.writeText(text)
        toast.success(`${type} copied to clipboard!`, {
            toastId: "copy-toast",
            icon: "📋",
        });
    };



    return (
        // <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
        <div className="min-h-screen w-full px-5 py-0 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
            <ToastContainer
                position="top-right"
                autoClose={1800}
                hideProgressBar
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="dark"
                transition={Bounce}
                toastStyle={{
                    marginTop: "65px",
                }}
            />

            <div className="heading flex flex-col justify-center items-center my-12">
                <div className='flex gap-2 justify-center items-center'>
                    <img className='h-10 w-10 rounded-full'
                        src={favicon} alt="image" />
                    <span className='text-white text-4xl font-bold'>Pass<span className='text-green-400'>Vault</span></span>
                </div>

                <p className='text-sm text-gray-400 text-center'>
                    Secure. Store. Access.
                </p>
            </div>

            <div className='my-8'>
                <div className="container flex justify-between items-center my-7">
                    <input value={form.site} onChange={handleChange}
                        className="mx-auto w-2/3 bg-white/10 border py-1 px-3 cursor-pointer border-white/20 text-white rounded-xl backdrop-blur-md focus:focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 focus:placeholder:text-white"
                        type="text"
                        name='site'
                        placeholder="Enter Website's URL" />
                </div>

                <div className="flex flex-row justify-center items-center gap-3">
                    <input
                        value={form.username}
                        onChange={handleChange}
                        className="w-1/3 bg-white/10 border py-1 px-3 border-white/20 text-white rounded-xl"
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                    />

                    <div className="relative w-1/3">
                        <input
                            ref={passwordRef}
                            value={form.password}
                            onChange={handleChange}
                            className="w-full bg-white/10 border py-1 px-3 pr-10 border-white/20 text-white rounded-xl"
                            type="password"
                            name="password"
                            placeholder="Enter Password"
                        />

                        <img
                            ref={ref}
                            src={visible}
                            alt="hide"

                            onClick={passwordHide}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 invert cursor-pointer"


                        />
                    </div>
                </div>
            </div>

            <button onClick={savePassword} className="mx-auto my-10 block bg-green-400 cursor-pointer hover:bg-green-500 text-white px-5 py-3 rounded-xl">
                <span className="google-code text-black font-semibold text-md flex gap-2">
                    <PlusIcon /> Add Password</span>
            </button>

            <div className="w-11/12 mx-auto mt-10">

                <div className="w-11/12 mx-auto mt-10">
                    <h2 className="text-2xl font-bold text-white mb-5">
                        Saved <span className="text-green-400">Passwords</span>{passwordArray.length === 0 && <div className='text-center my-7 text-white text-lg font-medium py-10 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl'> No passwords to show</div>}
                    </h2>


                    <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/10 backdrop-blur-md">
                        {passwordArray.length != 0 &&
                            <table className="w-full text-white">
                                <thead className="bg-green-500 text-black">
                                    <tr>
                                        <th className="py-3 px-4 text-left text-lg orbitron">Website</th>
                                        <th className="py-3 px-4 text-left text-lg orbitron">Username</th>
                                        <th className="py-3 px-4 text-left text-lg orbitron">Password</th>
                                        <th className="py-3 px-4 text-center text-lg orbitron">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {passwordArray.map((item, index) => {
                                        return (
                                            <tr key={index}>


                                                <td className="py-4 px-4">
                                                    <div className='flex gap-2 items-center' onClick={() => { copyText(item.site, "Website's URL") }}>
                                                        <a href={item.site}
                                                            target='_blank'
                                                            className="google-code hover:text-green-400 hover:underline transition-colors duration-200"
                                                        >
                                                            {item.site}
                                                        </a>
                                                        <CopyIcon size={20} className="cursor-pointer text-green-400 hover:text-green-500 transition-all duration-200 hover:scale-110" />
                                                    </div>
                                                </td>

                                                <td className="py-3 px-4">
                                                    <div className='flex gap-2 items-center' onClick={() => { copyText(item.username, "Username") }}>
                                                        <a
                                                            className="google-code hover:text-green-400 transition-colors duration-200"
                                                        >
                                                            {item.username}
                                                        </a>
                                                        <CopyIcon size={20} className="cursor-pointer  text-green-400 hover:text-green-500 transition-all duration-200 hover:scale-110" />
                                                    </div>
                                                </td>

                                                <td className="py-3 px-4">
                                                    <div className='flex gap-2 items-center' onClick={() => { copyText(item.password, "Password") }}>
                                                        <a
                                                            className="google-code hover:text-green-400 transition-colors duration-200"
                                                        >
                                                            {"*".repeat(item.password.length)}
                                                        </a>
                                                        <CopyIcon size={20} className="cursor-pointer text-green-400 hover:text-green-500 transition-all duration-200 hover:scale-110" />
                                                    </div>
                                                </td>

                                                <td className="py-3 px-4 flex justify-center gap-4">
                                                    <button className="text-blue-500 cursor-pointer hover:text-blue-600 transition-all duration-200 hover:scale-110 px-3 py-1 rounded-lg" onClick={() => { editPassword(item.id) }}>
                                                        <Edit size={24} />
                                                        {/* Edit */}
                                                    </button>

                                                    <button className="text-red-500 cursor-pointer hover:text-red-600 transition-all duration-200 hover:scale-110" onClick={() => { deletePassword(item.id) }}>
                                                        <Delete size={24} />
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Manager
