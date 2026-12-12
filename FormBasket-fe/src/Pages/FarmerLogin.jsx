import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFarmer from "../Hooks/useFarmer";
import "./CSS/FarmerLogin.css";

export default function FarmerLogin() {

    let { loginFarmer, error } = useFarmer();

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const Handling_Change = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handle_Submit = async (event) => {
        event.preventDefault();

        let response = await loginFarmer(form);

        if (response) {

            setForm({
                email: "",
                password: ""
            });

            alert("Farmer Login Successful!");

            navigate("/farmer-dashboard");
        }
    };

    return (
        <>
            <div className="farmer-login-container">

                <div className="farmer-login-box">

                    <h2>Farmer Login</h2>

                    <p>Welcome Back to FarmBasket!</p>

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

                        {error && (
                            <p className="error-message">
                                {error}
                            </p>
                        )}

                        <button type="submit">
                            Farmer Login
                        </button>

                    </form>

                    <p className="farmer-register-link">
                        Don't have an account?

                        <Link to="/farmer-register">
                            Register Here
                        </Link>
                    </p>

                </div>

            </div>
        </>
    );
}