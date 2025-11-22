import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";
import { useSearchParams, useNavigate } from "react-router-dom";
import type { Product } from "../types/product";

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const fetchProducts = async (categories: string[], sort: string) => {
        setLoading(true);
        try {
            const res = await axios.get<Product[]>("https://fakestoreapi.com/products");
            let data = res.data;
            if (categories.length > 0) {
                data = data.filter(p => categories.includes(p.category));
            }
            if (sort === "price_asc") data.sort((a, b) => a.price - b.price);
            if (sort === "price_desc") data.sort((a, b) => b.price - a.price);
            if (sort === "title_asc") data.sort((a, b) => a.title.localeCompare(b.title));
            if (sort === "title_desc") data.sort((a, b) => b.title.localeCompare(a.title));

            setProducts(data);
        } catch (error) {
            console.error(error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const cat = searchParams.get("categories");
        console.log({ cat });
        const categories = searchParams.get("categories")
            ?.split(",")
            ?.filter(Boolean) || [];

        const sort = searchParams.get("sort") || "";
        console.log({ categories, sort });

        fetchProducts(categories, sort);
    }, [searchParams]);

    return (
        <div className="container py-4">


            <div className="mb-4">
                <h2 className="fw-bold">Discover Products</h2>
                <p className="text-muted mb-0">
                    Browse our collection of quality products
                </p>
            </div>


            <FilterBar
                onApply={(f) => {
                    const params = new URLSearchParams();
                    if (f.categories.length)
                        params.set("categories", f.categories.join(","));
                    if (f.sort) params.set("sort", f.sort);
                    navigate({ pathname: "/", search: params.toString() });
                }}
            />


            <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
                <h5 className="fw-semibold">Products</h5>
                <div>
                    <small className="text-muted">
                        {loading ? "Loading..." : `${products.length} items`}
                    </small>
                </div>
            </div>


            <div className="row g-4">
                {products.map((p) => (
                    <div key={p.id} className="col-6 col-md-4 col-lg-3">
                        <ProductCard product={p} />
                    </div>
                ))}

                {!loading && products.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info">
                            No products found with selected filters.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}