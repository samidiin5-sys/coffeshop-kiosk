import { createBrowserRouter } from "react-router-dom";

import Templates from "../Templates";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminOrderPage from "../pages/admin/AdminOrderPage";
import AdminProductPage from "../pages/admin/AdminProductPage";
import AdminCategoryPage from "../pages/admin/AdminCategoryPage";
import KasirOrderPage from "../pages/kasir/KasirOrderPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Templates />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/cart",
                element: <Cart />,
            },
            {
                path: "/checkout",
                element: <Checkout />,
            },
        ],
    },

    {
        path: "/kasir/orders",
        element: <KasirOrderPage />,
    },

    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                path: "dashboard",
                element: <AdminDashboard />,
            },
            {
                path: "orders",
                element: <AdminOrderPage />,
            },
            {
                path: "products",
                element: <AdminProductPage />,
            },
            {
                path: "categories",
                element: <AdminCategoryPage />,
            },
        ],
    },
]);