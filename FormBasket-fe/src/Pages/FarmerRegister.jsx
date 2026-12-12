import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useFarmer from "../Hooks/useFarmer";
import "./CSS/FarmerRegister.css";

export default function FarmerRegister() {

    let { addFarmer, error } = useFarmer();

    const navigate = useNavigate();

    const [form, setform] = useState({
        farmername: "",
        email: "",
        phone: "",
        farmname: "",
        address: "",
        city: "",
        pincode: "",
        password: ""
    });

    // Handle Input Change
    const Handling_Change = (e) => {

        setform({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    // Handle Registration
    const handle_Submit = async (event) => {

        event.preventDefault();

        try {

            let response = await addFarmer(form);

            if (response) {

                setform({
                    farmername: "",
                    email: "",
                    phone: "",
                    farmname: "",
                    address: "",
                    city: "",
                    pincode: "",
                    password: ""
                });

                alert("Farmer Registration Successful!");

                navigate("/farmer-login");

            }

        }
        catch (error) {

            console.log(error);

        }

    };

    return (
        <>
            <div className="farmer-container">

                <div className="farmer-box">

                    <h2>Farmer Registration</h2>

                    <p>Join FarmBasket as a Farmer</p>

                    <form onSubmit={handle_Submit}>

                        <div className="input-group">

                            <label>Farmer Name</label>

                            <input
                                type="text"
                                name="farmername"
                                placeholder="Enter your name"
                                value={form.farmername}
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

                            <label>Farm Name</label>

                            <input
                                type="text"
                                name="farmname"
                                placeholder="Enter your farm name"
                                value={form.farmname}
                                onChange={Handling_Change}
                                required
                            />

                        </div>

                        <div className="input-group">

                            <label>Farm Address</label>

                            <textarea
                                name="address"
                                placeholder="Enter your farm address"
                                value={form.address}
                                rows="3"
                                onChange={Handling_Change}
                                required
                            ></textarea>

                        </div>

                        <div className="input-group">

                            <label>Farm City</label>

                            <input
                                type="text"
                                name="city"
                                placeholder="Enter your city"
                                value={form.city}
                                onChange={Handling_Change}
                                required
                            />

                        </div>

                        <div className="input-group">

                            <label>Pincode</label>

                            <input
                                type="text"
                                name="pincode"
                                placeholder="Enter your pincode"
                                value={form.pincode}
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

                        {error && <p>{error}</p>}

                        <button type="submit">
                            Register as Farmer
                        </button>

                    </form>

                    <p>
                        Already registered?

                        <Link to="/farmer-login">
                            Farmer Login
                        </Link>

                    </p>

                </div>

            </div>
        </>
    );
}