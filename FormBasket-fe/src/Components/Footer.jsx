import "./CSS/Footer.css";

export default function Footer(){

    return(
        <>
            <footer className="footer">

                <div className="footer-content">

                    <div className="footer-logo">
                        <h2>🌱 FarmBasket</h2>
                        <p>Fresh Products Directly From Farmers</p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <a href="/">Home</a>
                        <a href="/categories">Categories</a>
                        <a href="/products">Products</a>
                        <a href="/cart">Cart</a>
                    </div>

                    <div className="footer-contact">
                        <h3>Contact Us</h3>
                        <p>Email: Admin@farmbasket.com</p>
                        <p>Phone: +91 7305246875</p>
                        <p>Location: Tamil Nadu, India</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© 2026 FarmBasket. All Rights Reserved.</p>
                </div>

            </footer>
        </>
    )
}