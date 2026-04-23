import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./components/Home"
import Login from "./components/Login"
import ProtectedRoute from "./components/ProtectedRoute"
import { useState } from "react"


const App=()=>{
  const [itemList,setItemList] = useState([])
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App