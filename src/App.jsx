import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./components/Home"
import Login from "./components/Login"
import CookBook from "./components/CookBook"
import ProtectedRoute from "./components/ProtectedRoute"
import { useState } from "react"


const App=()=>{
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/cookbook" element={<ProtectedRoute><CookBook/></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App