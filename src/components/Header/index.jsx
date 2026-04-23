import { useNavigate } from 'react-router';
import './index.css'
import { useState } from 'react';
const Header=()=>{
    const navigate = useNavigate()

    const onClickLogout=()=>{
        localStorage.setItem("isLoggedIn", JSON.stringify(false));
        navigate("/login");
    }


    return (
        <>
        <div className="main-cont">
            <div className="logo-section">
                <img src="https://static.vecteezy.com/system/resources/previews/002/233/113/non_2x/restaurant-service-abstract-logo-template-symbol-icon-free-vector.jpg" alt="logo"/>
                <h1>RecipeFinder</h1>
            </div>
            <nav className="nav-section">
                <p>Home</p>
                <p>Browser</p>
                <p>CookBook</p>
            </nav>
            <div className="icon-section">
                <button onClick={onClickLogout}>Logout</button>
            </div>
        </div>
        </>
    )
}

export default Header