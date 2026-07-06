import { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginImage from "../assets/login-illustration.png";
import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

   const handleLogin = (e) => {

    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {

        alert("Please enter Email and Password");
        return;

    }

    alert("Login Successful");

    navigate("/dashboard");

};

    return (

        <div className="login-page">

            <div className="login-container">

                {/* Left Section */}

                <div className="login-left">

                    <img

                        src={loginImage}

                        alt="Student Management"

                        className="login-image"

                    />

                </div>

                {/* Right Section */}

                <div className="login-right">

                    <div className="login-card">

                        <div className="login-tabs">

                            <button className="active">

                                Student

                            </button>

                            <button>

                                Teacher

                            </button>

                        </div>

                        <h1>

                            Welcome Back!

                        </h1>

                        <p>

                            Please login to continue

                        </p>

                        <form onSubmit={handleLogin}>

                            <div className="input-group">

                                <label>

                                    Email Address

                                </label>

                                <input

                                    type="email"

                                    placeholder="Enter your email"

                                    value={email}

                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }

                                    required

                                />                            </div>

                            <div className="input-group">

                                <label>

                                    Password

                                </label>

                                <div className="password-box">

                                    <input

                                        type={showPassword ? "text" : "password"}

                                        placeholder="Enter your password"

                                        value={password}

                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }

                                        required

                                    />

                                    <span

                                        className="eye-icon"

                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }

                                    >

                                        {

                                            showPassword

                                                ?

                                                "🙈"

                                                :

                                                "👁"

                                        }

                                    </span>

                                </div>

                            </div>

                            <div className="login-options">

                                <label>

                                    <input

                                        type="checkbox"

                                    />

                                    Remember Me

                                </label>

                                <a

                                    href="/"

                                    onClick={(e) => e.preventDefault()}

                                >

                                    Forgot Password?

                                </a>

                            </div>

                            <button

                                type="submit"

                                className="login-btn"

                            >

                                🔐 Login

                            </button>

                            <div className="divider">

                                OR

                            </div>

                            <button

                                type="button"

                                className="demo-btn"

                               onClick={() => navigate("/dashboard")}

                            >

                                👤 Login as Demo

                            </button>

                            <p className="bottom-text">

                                Don't have an account?

                                <span>

                                    Contact Administrator

                                </span>

                            </p>                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;