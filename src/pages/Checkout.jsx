import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../config";
import {
    FaArrowLeft,
    FaCheck,
    FaMoneyBillWave,
    FaQrcode,
    FaReceipt,
} from "react-icons/fa";

import qrisImage from "../assets/images/qris.png";

export default function Checkout() {
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("cash");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCart(savedCart);
    }, []);

    const totalPrice = cart.reduce((total, item) => {
        return total + Number(item.price) * item.quantity;
    }, 0);

    async function processCheckout() {
        if (cart.length === 0) {
            alert("Cart masih kosong");
            return;
        }

        setLoading(true);

        try {
            const items = cart.map((item) => ({
                productId: item.id,
                quantity: item.quantity,
            }));

            const formData = new FormData();
            formData.append("items", JSON.stringify(items));

            const response = await fetch(`${API_URL}/orders`, {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (response.ok) {
                localStorage.removeItem("cart");
                setSuccess(true);

                setTimeout(() => {
                    navigate("/");
                }, 2500);
            } else {
                alert(result.message || "Checkout gagal");
            }
        } catch (error) {
            console.error(error.message);
            alert("Terjadi kesalahan saat checkout");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-[#faf7f2] px-6 py-10 animate-fadeIn">
            <section className="mx-auto max-w-6xl">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-black text-[#1c2433]">
                            Checkout
                        </h1>
                        <p className="text-gray-500">
                            Pilih metode pembayaran sebelum membuat order.
                        </p>
                    </div>

                    <Link
                        to="/cart"
                        className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold shadow"
                    >
                        <FaArrowLeft />
                        Back to Cart
                    </Link>
                </div>

                {success && (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 px-4">
                        <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl animate-slideUp">
                            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-4 border-green-100">
                                <FaCheck className="text-4xl text-green-500" />
                            </div>

                            <h2 className="text-2xl font-black text-gray-900">
                                Order Berhasil!
                            </h2>

                            <p className="mt-2 text-gray-500">
                                Pesanan kamu sudah masuk ke sistem kasir.
                            </p>
                        </div>
                    </div>
                )}

                {cart.length === 0 ? (
                    <div className="rounded-3xl bg-white p-10 text-center shadow">
                        <h2 className="text-2xl font-bold">
                            Tidak ada pesanan
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Silakan pilih menu terlebih dahulu.
                        </p>

                        <Link
                            to="/"
                            className="mt-6 inline-block rounded-xl bg-amber-600 px-6 py-3 font-bold text-white"
                        >
                            Back to Menu
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* LEFT CONTENT */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* ORDER ITEMS */}
                            <div className="rounded-3xl bg-white p-6 shadow-sm">
                                <h2 className="mb-5 text-2xl font-black text-[#1c2433]">
                                    Order Details
                                </h2>

                                <div className="space-y-4">
                                    {cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-4 rounded-2xl bg-[#faf7f2] p-4"
                                        >
                                            <img
                                                src={`${API_URL}/uploads/${item.image}`}
                                                alt={item.name}
                                                className="h-20 w-20 rounded-2xl object-cover"
                                            />

                                            <div className="flex-1">
                                                <h3 className="font-black text-[#1c2433]">
                                                    {item.name}
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    {item.quantity} x Rp{" "}
                                                    {Number(item.price).toLocaleString("id-ID")}
                                                </p>
                                            </div>

                                            <p className="font-black text-amber-700">
                                                Rp{" "}
                                                {(Number(item.price) * item.quantity).toLocaleString(
                                                    "id-ID"
                                                )}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* PAYMENT METHOD */}
                            <div className="rounded-3xl bg-white p-6 shadow-sm">
                                <h2 className="mb-5 text-2xl font-black text-[#1c2433]">
                                    Payment Method
                                </h2>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <button
                                        onClick={() => setPaymentMethod("cash")}
                                        className={`rounded-2xl border p-5 text-left transition ${paymentMethod === "cash"
                                                ? "border-amber-600 bg-amber-50"
                                                : "border-gray-200 bg-white hover:bg-gray-50"
                                            }`}
                                    >
                                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                                            <FaMoneyBillWave />
                                        </div>

                                        <h3 className="text-xl font-black text-[#1c2433]">
                                            Cash
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Bayar langsung ke kasir setelah order dibuat.
                                        </p>
                                    </button>

                                    <button
                                        onClick={() => setPaymentMethod("qris")}
                                        className={`rounded-2xl border p-5 text-left transition ${paymentMethod === "qris"
                                                ? "border-amber-600 bg-amber-50"
                                                : "border-gray-200 bg-white hover:bg-gray-50"
                                            }`}
                                    >
                                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                                            <FaQrcode />
                                        </div>

                                        <h3 className="text-xl font-black text-[#1c2433]">
                                            QRIS
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Scan QR untuk melakukan pembayaran digital.
                                        </p>
                                    </button>
                                </div>

                                {paymentMethod === "qris" && (
                                    <div className="mt-6 rounded-3xl bg-[#faf7f2] p-6 text-center">
                                        <h3 className="text-xl font-black text-[#1c2433]">
                                            Scan QRIS
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Scan QR di bawah ini menggunakan aplikasi pembayaran.
                                        </p>

                                        <div className="mx-auto mt-5 w-64 rounded-3xl bg-white p-4 shadow-sm">
                                            <img
                                                src={qrisImage}
                                                alt="QRIS Payment"
                                                className="h-56 w-full object-contain"
                                            />
                                        </div>

                                        <p className="mt-4 text-sm font-semibold text-amber-700">
                                            Setelah pembayaran, klik tombol Place Order.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* SUMMARY */}
                        <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                                    <FaReceipt />
                                </div>

                                <h2 className="text-2xl font-black text-[#1c2433]">
                                    Summary
                                </h2>
                            </div>

                            <div className="space-y-3 text-gray-600">
                                <div className="flex justify-between">
                                    <span>Total Menu</span>
                                    <span>{cart.length}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Payment</span>
                                    <span className="uppercase">{paymentMethod}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Total Harga</span>
                                    <span>
                                        Rp {totalPrice.toLocaleString("id-ID")}
                                    </span>
                                </div>
                            </div>

                            <div className="my-5 border-t"></div>

                            <button
                                onClick={processCheckout}
                                disabled={loading}
                                className="w-full rounded-xl bg-[#1c2433] py-4 font-bold text-white transition hover:bg-amber-700 disabled:opacity-60"
                            >
                                {loading ? "Processing..." : "Place Order"}
                            </button>

                            <p className="mt-4 text-center text-sm text-gray-500">
                                Order akan masuk ke dashboard kasir dengan status pending.
                            </p>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}