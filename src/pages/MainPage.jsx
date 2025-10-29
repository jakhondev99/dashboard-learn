import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const MainPage = () => {
  const navigate = useNavigate();
   useEffect(() => {
      let isLogged = !localStorage.getItem("isLogged")
        if (isLogged) {
          navigate("/login")
        }
    },[])
  return (
    <div>MainPage
      <button onClick={() => {
        localStorage.removeItem("isLogged")
        navigate("/login")
      }}>Log out</button>
    </div>
  )
}

export default MainPage