import "./CSS/Profile.css";

export default function Profile(){

    return(
        <>
            <section className="profile-page">

                <div className="profile-container">

                    <div className="profile-heading">
                        <h1>My Profile</h1>
                        <p>Manage your FarmBasket account</p>
                    </div>

                    <div className="profile-card">

                        <div className="profile-image">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                alt="Profile"
                            />
                        </div>

                        <h2>Sunil Kumar</h2>
                        <p>Customer</p>

                        <div className="profile-details">

                            <div className="profile-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    value="Sunil Kumar"
                                    readOnly
                                />
                            </div>

                            <div className="profile-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    value="sunil@gmail.com"
                                    readOnly
                                />
                            </div>

                            <div className="profile-field">
                                <label>Mobile Number</label>
                                <input
                                    type="tel"
                                    value="9876543210"
                                    readOnly
                                />
                            </div>

                            <div className="profile-field">
                                <label>Address</label>
                                <textarea
                                    value="Tamil Nadu, India"
                                    readOnly
                                ></textarea>
                            </div>

                        </div>

                        <button className="edit-profile-btn">
                            Edit Profile
                        </button>

                        <button className="logout-btn">
                            Logout
                        </button>

                    </div>

                </div>

            </section>
        </>
    )
}