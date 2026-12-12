import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../Hooks/useAuth";
import "./CSS/Signup.css";

export default function Signup() {

    let { signup, error } = useAuth();

    const navigate = useNavigate();

    let [form, setform] = useState({
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const Handling_Change = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handle_Submit = async (event) => {
        event.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Password and Confirm Password do not match");
            return;
        }

        try {

            let userData = {
                username: form.username,
                email: form.email,
                phone: form.phone,
                password: form.password
            };

            let response = await signup(userData);

            if (response) {

                setform({
                    username: "",
                    email: "",
                    phone: "",
                    password: "",
                    confirmPassword: ""
                });

                alert("Account created successfully!");

                navigate("/");
            }

        }
        catch (error) {
            console.log(error);
            alert("Unable to create your account. Please try again.");
        }
    };

    return (
        <>
            <div className="signup-container">

                <div className="signup-box">

                    <h2>Create Account</h2>

                    <p>Join FarmBasket Today!</p>

                    <form onSubmit={handle_Submit}>

                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Enter your name"
                                value={form.username}
                                onChange={Handling_Change}
                                required
                            />
                        </div>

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
                            <label>Mobile Number</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter your mobile number"
                                value={form.phone}
                                onChange={Handling_Change}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Create password"
                                value={form.password}
                                onChange={Handling_Change}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm password"
                                value={form.confirmPassword}
                                onChange={Handling_Change}
                                required
                            />
                        </div>

                        {error && <p>{error}</p>}

                        <button type="submit">
                            Create Account
                        </button>

                    </form>

                    <p className="login-link">
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>

                </div>

            </div>
        </>
    );
}