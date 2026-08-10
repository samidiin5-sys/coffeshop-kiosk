import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";

import BannerCarousel from "../components/BannerCarousel";
import ProductCard from "../components/ProductCard";
import { API_URL } from "../config";

export default function Home() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    async function getCategories() {
        try {
            const response = await fetch(`${API_URL}/categories`);
            const result = await response.json();

            console.log("CATEGORIES:", result);

            if (Array.isArray(result.data)) {
                setCategories(result.data);
            } else if (Array.isArray(result)) {
                setCategories(result);
            } else {
                setCategories([]);
            }
        } catch (error) {
            console.error(error.message);
            setCategories([]);
        }
    }

    async function getProducts() {
        try {
            const response = await fetch(`${API_URL}/product`);
            const result = await response.json();

            console.log("PRODUCTS:", result);

            if (Array.isArray(result.data)) {
                setProducts(result.data);
            } else if (Array.isArray(result.data?.products)) {
                setProducts(result.data.products);
            } else if (Array.isArray(result.data?.rows)) {
                setProducts(result.data.rows);
            } else if (Array.isArray(result)) {
                setProducts(result);
            } else {
                setProducts([]);
            }

            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setProducts([]);
            setLoading(false);
        }
    }
    useEffect(() => {
        getCategories();
        getProducts();
    }, []);

    const filteredProducts = Array.isArray(products)
        ? products.filter((product) => {
            const productName = product.name || "";

            const matchSearch = productName
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchCategory = selectedCategory
                ? product.categoryId === Number(selectedCategory) : true;
            return matchSearch && matchCategory;
        }) : [];
    return (
        <main className="min-h-screen bg-gray-50 animate-fadeIn">
            {/* HERO BANNER */}
            <section className="max-w-7xl mx-auto px-6 pt-6">
                <BannerCarousel />
            </section>

            {/* CATEGORY + SEARCH */}
            <section className="max-w-7xl mx-auto px-6 mt-8">
                <div className="bg-white rounded-2xl shadow-sm p-5">
                    <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                        <div className="flex gap-3 overflow-x-auto pb-2 w-full lg:w-auto">
                            <button
                                onClick={() => setSelectedCategory("")}
                                className={`px-5 py-2 rounded-full font-semibold whitespace-nowrap transition ${selectedCategory === ""
                                    ? "bg-amber-600 text-white shadow-md"
                                    : "bg-gray-100 text-gray-700 hover:bg-amber-100"
                                    }`}
                            >
                                All Menu
                            </button>

                            {Array.isArray(categories) && categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(String(category.id))}
                                    className={`px-5 py-2 rounded-full font-semibold whitespace-nowrap transition ${selectedCategory === String(category.id)
                                        ? "bg-amber-600 text-white shadow-md"
                                        : "bg-gray-100 text-gray-700 hover:bg-amber-100"
                                        }`}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>

                        <div className="w-full lg:w-96">
                            <input
                                type="text"
                                placeholder="Search menu..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCT LIST */}
            <section className="max-w-7xl mx-auto px-6 mt-8 pb-10">
                <div className="flex items-end justify-between mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Our Menu</h2>
                        <p className="text-gray-500 mt-1">
                            Choose your favorite coffee, snack, or dessert.
                        </p>
                    </div>

                    <p className="text-sm text-gray-500 hidden md:block">
                        {filteredProducts.length} menu available
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center gap-3 mt-16">
                        <Spinner />
                        <p className="font-semibold text-gray-600">
                            Sedang memuat menu...
                        </p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
                        <h3 className="text-xl font-bold text-gray-800">
                            Menu tidak ditemukan
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Coba gunakan kata kunci lain atau pilih kategori berbeda.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {filteredProducts.map((product, index) => (
                            <div
                                key={product.id}
                                className="h-full animate-slideUp"
                                style={{
                                    animationDelay: `${index * 80}ms`,
                                    animationFillMode: "both",
                                }}
                            >
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}