import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../Hooks/useAuth";
import "../Pages/CSS/Login.css";

export default function Login() {

    let { login, error } = useAuth();

    const navigate = useNavigate();

    let [form, setform] = useState({
        email: "",
        password: ""
    });

    const Handling_Change = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handle_Submit = async (event) => {
        event.preventDefault();

        try {

            let response = await login(form);

            if (response) {

                setform({
                    email: "",
                    password: ""
                });

                alert("Login successful!");

                navigate("/");
            }

        }
        catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <div className="login-container">

                <div className="login-box">

                    <h2>Welcome Back!</h2>

                    <p>Login to your FarmBasket Account</p>

                    <form onSubmit={handle_Submit}>

                        <div className="input-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={Handling_Change}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={Handling_Change}
                                required
                            />
                        </div>

                        {error && <p>{error}</p>}

                        <button type="submit">Login</button>

                    </form>

                    <p className="signup-link">
                        Don't have an account?
                        <Link to="/signup"> Sign Up</Link>
                    </p>

                </div>

            </div>
        </>
    );
}