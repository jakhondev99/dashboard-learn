import { Navigate, Route, Routes } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import MainPage from "./pages/MainPage"

function App() {

  return (
    <div className='w-screen'>
        <Routes>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/dashboard" element={<MainPage/>}/>
          <Route path="/404" element={<div>404</div>}/>
          <Route path="*" element={<Navigate to="/404"/>}/>
        </Routes>
    </div>
  )
}

export default App
