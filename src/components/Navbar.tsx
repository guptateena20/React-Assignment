import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { totalItems } = useCart();

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
            <div className="container">
                <Link className="navbar-brand fw-bold text-dark" to="/">
                    E-Shop
                </Link>

                <div className="ms-auto">
                    <Link
                        to="/cart"
                        className="btn position-relative border-dark"
                        style={{
                            background: "transparent",
                            borderWidth: "2px",
                            borderRadius: "5px",
                            padding: "5px 10px",
                        }}
                    >
                        <i
                            className="bi bi-cart3"
                            style={{ fontSize: "18px", color: "#000" }}
                        ></i>

                        {totalItems > 0 && (
                            <span
                                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark"
                                style={{ fontSize: "0.65rem" }}
                            >
                                {totalItems}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
}