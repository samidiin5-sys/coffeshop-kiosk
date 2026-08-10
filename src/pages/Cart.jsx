import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";
import { FaArrowLeft, FaMinus, FaPlus, FaTrash } from "react-icons/fa";

export default function Cart() {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart);
    }, []);

    function saveCart(newCart) {
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    function plus(id) {
        const newCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        saveCart(newCart);
    }

    function minus(id) {
        const newCart = cart.map((item) =>
            item.id === id && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 }
                : item
        );

        saveCart(newCart);
    }

    function removeItem(id) {
        const newCart = cart.filter((item) => item.id !== id);
        saveCart(newCart);
    }

    const totalItem = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const totalPrice = cart.reduce((total, item) => {
        return total + Number(item.price) * item.quantity;
    }, 0);

    return (
        <main className="min-h-screen bg-[#faf7f2] px-6 py-10">
            <section className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-black text-[#1c2433]">
                            Your Cart
                        </h1>
                        <p className="text-gray-500">
                            Periksa pesanan sebelum checkout.
                        </p>
                    </div>

                    <Link
                        to="/"
                        className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold shadow"
                    >
                        <FaArrowLeft />
                        Back
                    </Link>
                </div>

                {cart.length === 0 ? (
                    <div className="rounded-3xl bg-white p-10 text-center shadow">
                        <h2 className="text-2xl font-bold">
                            Cart masih kosong
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Silakan pilih menu dulu.
                        </p>

                        <Link
                            to="/"
                            className="mt-6 inline-block rounded-xl bg-[#d97706] px-6 py-3 font-bold text-white"
                        >
                            Pilih Menu
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-3">
                        <div className="space-y-4 lg:col-span-2">
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm"
                                >
                                    <img
                                        src={`${API_URL}/uploads/${item.image}`}
                                        alt={item.name}
                                        className="h-24 w-24 rounded-2xl object-cover"
                                    />

                                    <div className="flex-1">
                                        <h3 className="text-xl font-black text-[#1c2433]">
                                            {item.name}
                                        </h3>

                                        <p className="text-sm text-gray-500">
                                            Rp {Number(item.price).toLocaleString("id-ID")}
                                        </p>

                                        <div className="mt-3 flex items-center gap-3">
                                            <button
                                                onClick={() => minus(item.id)}
                                                className="rounded-full bg-gray-100 p-3"
                                            >
                                                <FaMinus className="text-xs" />
                                            </button>

                                            <span className="font-bold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => plus(item.id)}
                                                className="rounded-full bg-amber-100 p-3 text-amber-700"
                                            >
                                                <FaPlus className="text-xs" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-black text-[#1c2433]">
                                            Rp{" "}
                                            {(Number(item.price) * item.quantity).toLocaleString(
                                                "id-ID"
                                            )}
                                        </p>

                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="mt-3 text-red-500"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
                            <h2 className="text-2xl font-black text-[#1c2433]">
                                Summary
                            </h2>

                            <div className="mt-5 space-y-3 text-gray-600">
                                <div className="flex justify-between">
                                    <span>Total Menu</span>
                                    <span>{cart.length}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Total Item</span>
                                    <span>{totalItem}</span>
                                </div>
                            </div>

                            <div className="my-5 border-t"></div>

                            <div className="flex justify-between items-center">
                                <span className="font-bold">Total</span>
                                <span className="text-2xl font-black text-amber-700">
                                    Rp {totalPrice.toLocaleString("id-ID")}
                                </span>
                            </div>

                            <Link
                                to="/checkout"
                                className="mt-6 block rounded-xl bg-[#1c2433] py-4 text-center font-bold text-white"
                            >
                                Checkout
                            </Link>

                            <Link
                                to="/"
                                className="mt-3 block rounded-xl border py-4 text-center font-bold"
                            >
                                Add More
                            </Link>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}