import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../config";
import {
    FaArrowLeft,
    FaEnvelope,
    FaLock,
    FaMugHot,
} from "react-icons/fa";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e) {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("email", email);
            formData.append("password", password);

            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                setError(result.message || "Login gagal");
                setLoading(false);
                return;
            }

            const token = result.data.token;
            const user = result.data.user;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("role", user.role);

            if (user.role === "admin") {
                navigate("/admin/orders");
            } else if (user.role === "kasir") {
                navigate("/kasir/orders");
            } else {
                navigate("/");
            }
        } catch (error) {
            console.error(error.message);
            setError("Terjadi kesalahan saat login");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-[#faf7f2] px-6 py-10 animate-fadeIn">
            <section className="mx-auto grid max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-xl lg:grid-cols-2">
                {/* LEFT SIDE */}
                <div className="hidden bg-[#1c2433] p-10 text-white lg:flex lg:flex-col lg:justify-between">
                    <div>
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-600">
                            <FaMugHot className="text-3xl" />
                        </div>

                        <h1 className="mt-8 text-5xl font-black leading-tight">
                            Coffee Kiosk
                        </h1>

                        <p className="mt-4 text-gray-300">
                            Login sebagai admin atau kasir untuk mengelola order dan menu.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white/10 p-6">
                        <p className="text-sm text-gray-300">
                            Role akses:
                        </p>

                        <div className="mt-4 flex gap-3">
                            <span className="rounded-full bg-amber-500 px-4 py-2 font-bold">
                                Admin
                            </span>

                            <span className="rounded-full bg-white px-4 py-2 font-bold text-[#1c2433]">
                                Kasir
                            </span>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="p-8 md:p-12">
                    <Link
                        to="/"
                        className="mb-8 inline-flex items-center gap-2 font-bold text-gray-500 hover:text-amber-700"
                    >
                        <FaArrowLeft />
                        Back to Menu
                    </Link>

                    <h2 className="text-4xl font-black text-[#1c2433]">
                        Login
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Masuk menggunakan akun admin atau kasir.
                    </p>

                    {error && (
                        <div className="mt-6 rounded-2xl bg-red-50 px-5 py-4 font-semibold text-red-600">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="mt-8 space-y-5">
                        <div>
                            <label className="mb-2 block font-bold text-gray-700">
                                Email
                            </label>

                            <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4">
                                <FaEnvelope className="text-gray-400" />

                                <input
                                    type="email"
                                    placeholder="Masukkan email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-transparent outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block font-bold text-gray-700">
                                Password
                            </label>

                            <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4">
                                <FaLock className="text-gray-400" />

                                <input
                                    type="password"
                                    placeholder="Masukkan password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-transparent outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-2xl bg-[#1c2433] py-4 font-black text-white transition hover:bg-amber-700 disabled:opacity-60"
                        >
                            {loading ? "Loading..." : "Login"}
                        </button>
                    </form>
                </div>
            </section>
        </main>
    );
}