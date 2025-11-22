import { Link } from "react-router-dom";
import type { Product } from "../types/product";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className="product-card card h-100 border-0 shadow-sm rounded-4">
            <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">

                <div className="product-img-wrapper p-3 text-center bg-light rounded-top">
                    <img
                        src={product.image}
                        className="product-img"
                    />
                </div>

                <div className="card-body">

                    <span className="badge bg-light text-dark text-capitalize mb-2 px-3 py-2 rounded-pill border small">
                        {product.category}
                    </span>

                    <h6 className="fw-semibold mb-2 product-title">
                        {product.title}
                    </h6>

                    <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="text-warning fw-semibold">
                            ★ {product.rating?.rate || 4.2}
                        </span>
                        <small className="text-muted">
                            ({product.rating?.count} reviews)
                        </small>
                    </div>

                    <h5 className="fw-bold mb-3" style={{ color: '#29bebd' }}>
                        ${product.price}
                    </h5>
                </div>
            </Link>
        </div>
    );
}