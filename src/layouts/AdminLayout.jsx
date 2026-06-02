import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
    FaBox,
    FaClipboardList,
    FaHome,
    FaLayerGroup,
    FaSignOutAlt,
    FaMugHot,
} from "react-icons/fa";

export default function AdminLayout() {
    const location = useLocation();
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user")) || {};

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");
    }

    function active(path) {
        return location.pathname === path;
    }

    return (
        <main className="min-h-screen bg-[#f7f4ef]">
            <div className="flex min-h-screen">
                {/* SIDEBAR */}
                <aside className="fixed left-0 top-0 hidden h-screen w-72 bg-[#1c2433] px-5 py-6 text-white lg:block">
                    <div className="mb-10 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600">
                            <FaMugHot />
                        </div>

                        <div>
                            <h1 className="text-xl font-black">Coffee Admin</h1>
                            <p className="text-sm text-gray-300">Management Panel</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <Link
                            to="/admin/dashboard"
                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition ${active("/admin/dashboard")
                                    ? "bg-amber-600 text-white"
                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <FaHome />
                            Dashboard
                        </Link>

                        <Link
                            to="/admin/orders"
                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition ${active("/admin/orders")
                                    ? "bg-amber-600 text-white"
                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <FaClipboardList />
                            Orders
                        </Link>

                        <Link
                            to="/admin/products"
                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition ${active("/admin/products")
                                    ? "bg-amber-600 text-white"
                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <FaBox />
                            Products
                        </Link>

                        <Link
                            to="/admin/categories"
                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition ${active("/admin/categories")
                                    ? "bg-amber-600 text-white"
                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <FaLayerGroup />
                            Categories
                        </Link>
                    </nav>

                    <button
                        onClick={logout}
                        className="absolute bottom-6 left-5 right-5 flex items-center justify-center gap-3 rounded-2xl bg-red-500 px-4 py-3 font-bold text-white transition hover:bg-red-600"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>
                </aside>

                {/* CONTENT */}
                <section className="w-full lg:ml-72">
                    <header className="sticky top-0 z-40 border-b bg-white/90 px-6 py-4 shadow-sm backdrop-blur-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-black text-[#1c2433]">
                                    Admin Panel
                                </h2>
                                <p className="text-sm text-gray-500">
                                    Halo, {user.name || "Admin"}
                                </p>
                            </div>

                            <button
                                onClick={logout}
                                className="rounded-xl bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-600 lg:hidden"
                            >
                                Logout
                            </button>
                        </div>
                    </header>

                    <div className="p-6">
                        <Outlet />
                    </div>
                </section>
            </div>
        </main>
    );
}