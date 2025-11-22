import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, totalItems, totalValue, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="text-center py-5">
                <i className="bi bi-bag-x fs-1 text-muted" />
                <h3 className="mt-3">Your cart is empty</h3>
                <p className="text-muted">Start adding products to your cart</p>
                <Link to="/" className="btn mt-3" style={{ backgroundColor: '#29bebd', color: '#fff' }}>Browse Products</Link>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <Link to="/" className="text-decoration-none d-flex align-items-center mb-3">
                <i className="bi bi-arrow-left me-2" style={{ color: '#29bebd' }}></i> <span style={{ color: '#29bebd' }}>Continue Shopping</span>
            </Link>

            <div className="row g-4">
                <div className="col-lg-8">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h3 className="fw-bold">Shopping Cart</h3>
                        <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
                            Clear Cart
                        </button>
                    </div>

                    {cart.map((item) => (
                        <div className="card shadow-sm mb-3 border-0 cart-item-card" key={item.id}>
                            <div className="card-body">
                                <div className="row g-3 align-items-center">


                                    <div className="col-3">
                                        <div className="bg-light rounded p-2" style={{ height: "100px" }}>
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="img-fluid h-100 d-block mx-auto"
                                                style={{ objectFit: "contain" }}
                                            />
                                        </div>
                                    </div>


                                    <div className="col-6">
                                        <h6 className="fw-semibold text-truncate-2">{item.title}</h6>
                                        <p className="fw-bold mb-2" style={{ color: '#29bebd' }}>${item.price.toFixed(2)}</p>


                                        <div className="d-flex align-items-center">
                                            <button
                                                className="btn btn-light border me-2"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            >
                                                <i className="bi bi-dash"></i>
                                            </button>

                                            <span className="px-3 fw-semibold">{item.quantity}</span>

                                            <button
                                                className="btn btn-light border ms-2"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                <i className="bi bi-plus"></i>
                                            </button>

                                            <button
                                                className="btn btn-outline-danger btn-sm ms-3"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    </div>


                                    <div className="col-3 text-end">
                                        <p className="fw-bold fs-6">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>


                <div className="col-lg-4">
                    <div className="card shadow-sm border-0 position-sticky" style={{ top: "90px" }}>
                        <div className="card-body">
                            <h4 className="fw-bold mb-3">Order Summary</h4>

                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Subtotal ({totalItems} items)</span>
                                <span className="fw-semibold">${totalValue.toFixed(2)}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Shipping</span>
                                <span className="text-warning fw-semibold">Free</span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-3">
                                <span className="fw-bold fs-5">Total</span>
                                <span className="fw-bold fs-5" style={{ color: '#29bebd' }}>
                                    ${totalValue.toFixed(2)}
                                </span>
                            </div>

                            <button className="btn w-100" style={{ backgroundColor: '#29bebd', color: '#fff' }}>Proceed to Checkout</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}