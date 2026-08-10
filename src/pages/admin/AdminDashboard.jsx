import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import {
    FaBox,
    FaClipboardList,
    FaLayerGroup,
    FaMoneyBillWave,
} from "react-icons/fa";

export default function AdminDashboard() {
    const token = localStorage.getItem("token");

    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    async function getDashboardData() {
        try {
            setLoading(true);

            const orderResponse = await fetch(`${API_URL}/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const productResponse = await fetch(`${API_URL}/product`);
            const categoryResponse = await fetch(`${API_URL}/categories`);

            const orderResult = await orderResponse.json();
            const productResult = await productResponse.json();
            const categoryResult = await categoryResponse.json();

            setOrders(Array.isArray(orderResult.data) ? orderResult.data : Array.isArray(orderResult) ? orderResult : []);
            setProducts(Array.isArray(productResult.data) ? productResult.data : Array.isArray(productResult) ? productResult : []);
            setCategories(Array.isArray(categoryResult.data) ? categoryResult.data : Array.isArray(categoryResult) ? categoryResult : []);

            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setOrders([]);
            setProducts([]);
            setCategories([]);
            setLoading(false);
        }
    }

    useEffect(() => {
        getDashboardData();
    }, []);

    const totalRevenue = orders
        .filter((order) => order.status === "paid" || order.status === "done")
        .reduce((total, order) => {
            return total + Number(order.totalPrice);
        }, 0);

    const pendingOrders = orders.filter((order) => {
        return order.status === "pending";
    }).length;

    const doneOrders = orders.filter((order) => {
        return order.status === "done";
    }).length;

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-black text-[#1c2433]">
                    Dashboard
                </h1>

                <p className="text-gray-500">
                    Ringkasan data coffee shop.
                </p>
            </div>

            {loading ? (
                <div className="rounded-2xl bg-white p-10 text-center font-bold text-gray-500 shadow-sm">
                    Sedang memuat dashboard...
                </div>
            ) : (
                <>
                    <div className="grid gap-4 md:grid-cols-4">
                        <div className="rounded-3xl bg-white p-6 shadow-sm">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                                <FaClipboardList />
                            </div>

                            <p className="text-gray-500">Orders</p>

                            <h2 className="mt-2 text-4xl font-black text-[#1c2433]">
                                {orders.length}
                            </h2>
                        </div>

                        <div className="rounded-3xl bg-white p-6 shadow-sm">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                                <FaBox />
                            </div>

                            <p className="text-gray-500">Products</p>

                            <h2 className="mt-2 text-4xl font-black text-[#1c2433]">
                                {products.length}
                            </h2>
                        </div>

                        <div className="rounded-3xl bg-white p-6 shadow-sm">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                <FaLayerGroup />
                            </div>

                            <p className="text-gray-500">Categories</p>

                            <h2 className="mt-2 text-4xl font-black text-[#1c2433]">
                                {categories.length}
                            </h2>
                        </div>

                        <div className="rounded-3xl bg-white p-6 shadow-sm">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                                <FaMoneyBillWave />
                            </div>

                            <p className="text-gray-500">Revenue</p>

                            <h2 className="mt-2 text-3xl font-black text-[#1c2433]">
                                Rp {totalRevenue.toLocaleString("id-ID")}
                            </h2>
                        </div>
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <div className="rounded-3xl bg-white p-6 shadow-sm">
                            <h3 className="text-xl font-black text-[#1c2433]">
                                Order Status
                            </h3>

                            <div className="mt-5 space-y-4">
                                <div className="flex items-center justify-between rounded-2xl bg-yellow-50 px-5 py-4">
                                    <span className="font-bold text-yellow-700">
                                        Pending
                                    </span>

                                    <span className="text-2xl font-black text-yellow-700">
                                        {pendingOrders}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-2xl bg-green-50 px-5 py-4">
                                    <span className="font-bold text-green-700">
                                        Done
                                    </span>

                                    <span className="text-2xl font-black text-green-700">
                                        {doneOrders}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl bg-white p-6 shadow-sm">
                            <h3 className="text-xl font-black text-[#1c2433]">
                                Quick Info
                            </h3>

                            <div className="mt-5 space-y-4 text-gray-600">
                                <div className="flex justify-between">
                                    <span>Total Product</span>
                                    <span className="font-black text-[#1c2433]">
                                        {products.length}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Total Category</span>
                                    <span className="font-black text-[#1c2433]">
                                        {categories.length}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span>Total Order</span>
                                    <span className="font-black text-[#1c2433]">
                                        {orders.length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}