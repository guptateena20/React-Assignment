import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";
import { toast } from "react-toastify";

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(false);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const fetchProduct = async () => {
        setLoading(true);

        try {
            const response = await axios.get<Product>(
                `https://fakestoreapi.com/products/${id}`
            );
            setProduct(response.data);
        } catch (error) {
            console.error("Failed to fetch product:", error);
            setProduct(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!id) return;
        fetchProduct();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (!product)
        return <div className="alert alert-warning">Product not found.</div>;

    return (
        <div className="container py-5 fade-in">
            <button
                className="btn btn-link text-decoration-none mb-4"
                style={{ color: '#29bebd', marginBottom: '20px' }}
                onClick={() => navigate(-1)}
            >
                 <i className="bi bi-arrow-left me-2" style={{ color: '#29bebd' }}></i> <span style={{ color: '#29bebd' }}>Back to Products</span>
            </button>

            <div className="row g-5">
                <div className="col-md-6">
                    <div className="p-5 bg-light rounded-4 shadow-sm d-flex justify-content-center align-items-center product-image-box">
                        <img
                            src={product?.image}
                            alt={product?.title}
                            className="img-fluid"
                            style={{ maxHeight: "450px", objectFit: "contain" }}
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <span className="badge bg-secondary text-capitalize mb-3 px-3 py-2 rounded-pill">
                        {product?.category}
                    </span>

                    <h2 className="fw-bold mb-3">{product?.title}</h2>


                    <div className="d-flex align-items-center mb-3">
                        <span className="text-warning fw-bold me-1">★</span>
                        <span className="fw-semibold">
                            {product?.rating?.rate || 4.2}
                        </span>
                        <span className="text-muted ms-2">
                            ({product?.rating?.count || 120} reviews)
                        </span>
                    </div>


                    <h2 className="fw-bold mb-4 text-teal">
                        ${product?.price}
                    </h2>


                    <h5 className="fw-semibold mb-2">Description</h5>
                    <p className="text-muted lh-lg">{product?.description}</p>


                    <div className="d-flex gap-3">
                        <button
                            className="btn px-4 py-2 fw-semibold shadow-sm detail-btn"
                            style={{ backgroundColor: '#29bebd', color: 'white', width: '100%' }}
                            onClick={() => {
                                addToCart(product, qty);
                                toast.success("Item added to cart!");
                            }}
                        >
                            <i
                                className="bi bi-cart3"
                                style={{ fontSize: "1.2rem", color: "#fff", marginRight: '8px' }}
                            ></i>Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}