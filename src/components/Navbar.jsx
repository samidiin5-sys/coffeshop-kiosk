import { Link, useLocation } from "react-router-dom";
import { FaShoppingCart, FaUserLock, FaMugHot } from "react-icons/fa";

export default function Navbar() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* LOGO */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-amber-600 flex items-center justify-center text-white shadow-md">
                        <FaMugHot className="text-xl" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold text-gray-900 leading-none">
                            Coffee Kiosk
                        </h1>
                        <p className="text-xs text-amber-700 font-semibold mt-1">
                            Self Order Coffee Shop
                        </p>
                    </div>
                </Link>

                {/* MENU */}
                <div className="flex items-center gap-3">
                    <Link
                        to="/cart"
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition border ${isActive("/cart")
                                ? "bg-amber-600 text-white border-amber-600 shadow-md"
                                : "bg-white text-gray-800 border-gray-200 hover:bg-amber-50 hover:border-amber-300"
                            }`}
                    >
                        <FaShoppingCart />
                        <span>Cart</span>
                    </Link>

                    <Link
                        to="/login"
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition ${isActive("/login")
                                ? "bg-amber-700 text-white shadow-md"
                                : "bg-gray-900 text-white hover:bg-amber-700"
                            }`}
                    >
                        <FaUserLock />
                        <span>Login Admin / Kasir</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}