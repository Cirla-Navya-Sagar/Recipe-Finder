import { useState } from "react";
import "./index.css";
import { useNavigate, Navigate } from "react-router-dom"; 

const Login = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = () => {
    setError("");
    if (!isLogin) {
      if (!name || !email || !password || !confirmPassword) {
        setError("All fields are required");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      const user = { name, email, password };

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", JSON.stringify(false)); 
      setIsLogin(true);
    }

    else {
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "null" 
      );

      if (!storedUser) {
        setError("No user found. Please register first.");
        return;
      }

      if (!email || !password) {
        setError("Please enter email and password");
        return;
      }

      if (
        storedUser.email === email &&
        storedUser.password === password
      ) {
        localStorage.setItem("isLoggedIn", JSON.stringify(true)); 
        navigate("/");
        return;
      }

      setError("Invalid email or password");
    }
  };

  const userData = JSON.parse(
    localStorage.getItem("isLoggedIn") || "false"
  );

  if (userData) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="main-container">
      <div className="card">
        <h2>{isLogin ? "Login" : "Register"}</h2>

        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isLogin && (
          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}

        <button className="btn" onClick={handleSubmit}>
          {isLogin ? "Login" : "Register"}
        </button>

        {error && <p className="error-text">{error}</p>}

        <p className="Para-text" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span className="link-text">Register</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span className="link-text">Login</span> 
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Login;