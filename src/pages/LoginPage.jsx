import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const USERNAME = "admin"
const PASSWORD = "1234"

const LoginPage = () => {
  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")

  const [err,setErr] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    let isLogged = !!localStorage.getItem("isLogged")
      if (isLogged) {
        navigate("/dashboard")
      }
  },[])

  return (
    <div className='flex w-full h-screen items-center justify-center bg-amber-500'>
      <div className='w-[400px] flex flex-col bg-white p-5 rounded-xl gap-2'>
        <h2 className='text-[24px] font-bold text-amber-700'>Kirish</h2>
      <input 
        value={username}
        placeholder='Username kiriting...' 
        className='border-[1px] border-neutral-500 rounded-xl p-2'
        onChange={(e) => setUsername(e.target.value.trim())}
      />
      <input 
        value={password}
        placeholder='Parolni kiriting...' 
        className='border-[1px] border-neutral-500 rounded-xl p-2'
        onChange={(e) => setPassword(e.target.value.trim())}
        />
      <button 
        onClick={() => {
          if(username === USERNAME && password === PASSWORD) {
            localStorage.setItem("isLogged", true)
            navigate("/dashboard")
          } else {
              setErr("Username yoki Parol noto'g'ri!")
          }
        }} 
        disabled={username == "" || password == ""}

        className={
          username == "" || password == "" ? 'bg-neutral-600 rounded-xl py-2 text-white transition-all duration-500' : 'bg-amber-600 rounded-xl py-2 text-white transition-all duration-500'}>
            Kirish</button>
            {err && <div className='bg-red-500/20 border-red-500 border-[1.3px] rounded-lg text-red-500 px-4 py-1'>{err}</div>}
      </div>
    </div>
  )
}

export default LoginPage