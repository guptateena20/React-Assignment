import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

interface Props {
    onApply: (filters: { categories: string[]; sort: string }) => void;
}

export default function FilterBar({ onApply }: Props) {
    const [categories, setCategories] = useState<string[]>([]);
    const [selected, setSelected] = useState<string[]>([]);
    const [sort, setSort] = useState<string>("");

    const [searchParams, setSearchParams] = useSearchParams();

    const fetchCategories = async () => {
        try {
            const response = await axios.get<string[]>("https://fakestoreapi.com/products/categories");
            setCategories(response.data);
        } catch (error) {
            console.error("Failed to load categories:", error);
            setCategories([]);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        const cats = searchParams.get("categories");
        const s = searchParams.get("sort") || "";
        setSort(s);
        setSelected(cats ? cats.split(",").filter(Boolean) : []);
    }, [searchParams]);

    const toggleCategory = (c: string) => {
        setSelected((prev) =>
            prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
        );
    };

    const apply = () => {
        const params: any = {};
        if (selected.length) {
            params.categories = selected.join(",")
        };
        if (sort) {
            params.sort = sort
        };
        console.log('applying', params);
        setSearchParams(params);
        onApply({ categories: selected, sort });
    };

    const clear = () => {
        setSelected([]);
        setSort("");
        setSearchParams({});
        onApply({ categories: [], sort: "" });
    };

    return (
        <div className="filter-box mb-4">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="text-muted fw-medium small">Filter by:</span>

                {categories.map((c) => (
                    <button
                        key={c}
                        className={`filter-btn ${selected.includes(c) ? "active" : ""}`}
                        onClick={() => toggleCategory(c)}
                    >
                        {c}
                    </button>
                ))}
            </div>

            {selected.length > 0 && (
                <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                    <span className="text-muted small">Active filters:</span>

                    {selected.map((c) => (
                        <span key={c} className="filter-badge">
                            {c}
                            <button className="remove-btn" onClick={() => toggleCategory(c)}>
                                ✕
                            </button>
                        </span>
                    ))}

                    <button className="clear-all-btn" onClick={clear}>
                        Clear all
                    </button>
                </div>
            )}

            <div className="d-flex align-items-center gap-2">
                <label className="fw-semibold small">Sort:</label>
                <select
                    className="form-select form-select-sm w-auto"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="">None</option>
                    <option value="price_asc">Price: Low → High</option>
                    <option value="price_desc">Price: High → Low</option>
                    <option value="title_asc">Title: A → Z</option>
                    <option value="title_desc">Title: Z → A</option>
                </select>

                <button className="btn btn-sm px-3" style={{ backgroundColor: '#29bebd', color: 'white' }} onClick={apply}>
                    Apply
                </button>
            </div>
        </div>
    );
}