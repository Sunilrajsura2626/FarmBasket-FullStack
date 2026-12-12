import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../Hooks/useAuth";
import "../Pages/CSS/Login.css";

export default function AdminLogin() {

    let { login, logout, error } = useAuth();

    const navigate = useNavigate();

    let [form, setform] = useState({
        email: "",
        password: ""
    });

    let [adminError, setAdminError] = useState("");

    const Handling_Change = (e) => {
        setform({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handle_Submit = async (event) => {

        event.preventDefault();
        setAdminError("");

        try {

            let response = await login(form);

            if (response && response.role === "ADMIN") {

                setform({
                    email: "",
                    password: ""
                });

                alert("Admin Login Successful!");

                navigate("/admin-dashboard");

            }
            else {

                logout();

                setAdminError("Access Denied! Admin account mattum login panna mudiyum.");

            }

        }
        catch (error) {

            console.log(error);
            setAdminError("Invalid Admin Email or Password!");

        }
    };

    return (
        <>
            <div className="login-container">

                <div className="login-box">

                    <h2>Admin Login</h2>

                    <p>Login to your FarmBasket Admin Account</p>

                    <form onSubmit={handle_Submit}>

                        <div className="input-group">

                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter admin email"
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
                                placeholder="Enter admin password"
                                value={form.password}
                                onChange={Handling_Change}
                                required
                            />

                        </div>

                        {(adminError || error) && (
                            <p style={{ color: "red" }}>
                                {adminError || error}
                            </p>
                        )}

                        <button type="submit">
                            Admin Login
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
}