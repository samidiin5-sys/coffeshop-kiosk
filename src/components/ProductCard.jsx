import { useState } from "react";
import { FaCheck, FaPlus } from "react-icons/fa";
import { API_URL } from "../config";

export default function ProductCard({ product }) {
    const [showAlert, setShowAlert] = useState(false);

    function addToCart() {
        const oldCart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = oldCart.find((item) => item.id === product.id);

        let newCart;

        if (existingProduct) {
            newCart = oldCart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        } else {
            newCart = [
                ...oldCart,
                {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    description: product.description,
                    quantity: 1,
                },
            ];
        }

        localStorage.setItem("cart", JSON.stringify(newCart));
        setShowAlert(true);
    }

    return (
        <>
            {showAlert && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 px-4 animate-fadeIn">
                    <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl animate-slideUp">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-green-100">
                            <FaCheck className="text-4xl text-green-500" />
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900">
                            Berhasil!
                        </h2>

                        <p className="mt-2 text-gray-500">
                            {product.name} berhasil ditambahkan ke cart.
                        </p>

                        <button
                            onClick={() => setShowAlert(false)}
                            className="mt-6 rounded-xl bg-amber-600 px-7 py-3 font-bold text-white hover:bg-amber-700"
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}

            <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,0.14)]">
                <div className="relative p-4 pb-0">
                    <img
                        src={`${API_URL}/uploads/${product.image}`}
                        alt={product.name}
                        className="h-52 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.03]"
                    />

                    <span className="absolute left-7 top-7 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-amber-700 shadow-sm">
                        Fresh
                    </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                    <h3 className="min-h-[64px] text-2xl font-black leading-tight text-[#172033]">
                        {product.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-[48px] text-sm leading-6 text-gray-500">
                        {product.description ||
                            "Menu spesial dengan rasa nikmat dan kualitas terbaik."}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                                Price
                            </p>

                            <p className="text-2xl font-black text-amber-700">
                                Rp {Number(product.price).toLocaleString("id-ID")}
                            </p>
                        </div>

                        <button
                            onClick={addToCart}
                            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#172033] text-white shadow-md transition hover:bg-amber-700"
                        >
                            <FaPlus />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}