import { Navigate } from "react-router"
const ProtectedRoute=({children})=>{
    const isLoggedIn = JSON.parse(localStorage.getItem("isLoggedIn") || "false")

    return isLoggedIn ? children : <Navigate to="/login" replace/>
}

export default ProtectedRoute