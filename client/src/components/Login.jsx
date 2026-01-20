import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from "motion/react"
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const [state, setState] = useState("login")
  const {setShowLogin,backendUrl,setToken,setUser,setCredit} = useContext(AppContext)
  const[name,setName] = useState('')
  const[email,setEmail] = useState('')
  const[password,setPassword] = useState('')
  
  const onSubmitHandler = async(e)=>{
    e.preventDefault();
    try {
      if(state==='login'){

        const {data} = await axios.post(backendUrl + '/api/user/login',{email,password})
        if(data.success){
          setToken(data.token)
          setUser(data.user)
          setCredit(data.user.creditBalance)
          localStorage.setItem('token',data.token)
          setShowLogin(false)
        }else{
          toast.error(data.message)
        }

      }else{
        const {data} = await axios.post(backendUrl + '/api/user/register',{name,email,password})
        if(data.success){
          setToken(data.token)
          setUser(data.user)
          setCredit(data.user.creditBalance)
          localStorage.setItem('token',data.token)
          setShowLogin(false)
        }else{
          toast.error(data.message)
        }

      }
      
    } catch (error) {
      toast.error(error.message)
      
    }
  }

  useEffect(()=>{
    document.body.style.overflow='hidden';

    return ()=>{
      document.body.style.overflow='unset';
    }
  },[])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 
    z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <motion.form onSubmit={onSubmitHandler}
      initial={{opacity:0.2,y:50}}
      transition={{duration:0.3}}
      whileInView={{opacity:1,y:0}}
      viewport={{once:true}}      
      className='relative bg-white p-10 rounded-xl text-slate-500'>
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>
          {state === "login" ? "Login" : "Sign Up"}
        </h1>
        <p className='text-center text-sm text-neutral-500 mt-2'>
          {state === "login"
            ? "Please sign in to continue"
            : "Please sign up to continue"}
        </p>

        {state === "signup" && (
          <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
            <img src={assets.user_icon} alt="" className='w-4' />
            <input onChange={e => setName(e.target.value)} value={name} type="text" className='outline-none text-sm' placeholder='Full Name' required />
          </div>
        )}

        <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
          <img src={assets.email_icon_icon} alt="" className='w-4' />
          <input onChange={e => setEmail(e.target.value)} value={email} type="text" className='outline-none text-sm' placeholder='Email id' required />
        </div>

        <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-4'>
          <img src={assets.lock_icon_icon} alt="" className='w-4' />
          <input onChange={e => setPassword(e.target.value)} value={password} type="password" className='outline-none text-sm' placeholder='Password' required />
        </div>

        {state === "login" && (
          <p className='text-sm text-right mt-2 text-blue-600 cursor-pointer'>
            Forgotten password?
          </p>
        )}

        <button className='bg-blue-600 px-6 py-2 rounded-full text-white w-full mt-4'>
          {state === "login" ? "Login " : "Create Account"}
        </button>

        {state === "login" ? (
          <p className='mt-5 text-center'>
            Don't have an account?
            <span className='text-blue-600 cursor-pointer ml-1' onClick={() => setState("signup")}>
              Sign Up
            </span>
          </p>
        ) : (
          <p className='mt-5 text-center'>
            Already have an account?
            <span className='text-blue-600 cursor-pointer ml-1' onClick={() => setState("login")}>
              Sign In
            </span>
          </p>
        )}

        <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" className='absolute top-5 right-5 cursor-pointer' />
      </motion.form>
    </div>
  )
}

export default Login
