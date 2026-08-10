import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import {
    FaChevronDown,
    FaChevronUp,
    FaReceipt,
    FaSignOutAlt,
    FaSyncAlt,
    FaSearch,
} from "react-icons/fa";

export default function KasirOrderPage() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openOrderId, setOpenOrderId] = useState(null);

    const [filterStatus, setFilterStatus] = useState("all");
    const [searchOrder, setSearchOrder] = useState("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user")) || {};

    async function getOrders() {
        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();
            const orderData = result.data || [];

            const sortedOrders = orderData.sort((a, b) => b.id - a.id);

            setOrders(sortedOrders);
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setOrders([]);
            setLoading(false);
        }
    }

    async function updateStatus(orderId, status) {
        if (status === "cancel") {
            const confirmCancel = confirm(
                `Yakin ingin membatalkan Order #${orderId}?`
            );

            if (!confirmCancel) return;
        }

        try {
            const formData = new FormData();
            formData.append("status", status);

            const response = await fetch(
                `${API_URL}/orders/${orderId}/status`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const result = await response.json();

            if (response.ok) {
                getOrders();
            } else {
                alert(result.message || "Gagal update status");
            }
        } catch (error) {
            console.error(error.message);
            alert("Terjadi kesalahan saat update status");
        }
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");

        navigate("/login");
    }

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        getOrders();
    }, []);

    function statusBadge(status) {
        if (status === "pending") return "bg-yellow-50 text-yellow-700 border-yellow-200";
        if (status === "paid") return "bg-blue-50 text-blue-700 border-blue-200";
        if (status === "done") return "bg-green-50 text-green-700 border-green-200";
        if (status === "cancel") return "bg-red-50 text-red-700 border-red-200";

        return "bg-gray-50 text-gray-700 border-gray-200";
    }

    const filteredOrders = orders.filter((order) => {
        const matchStatus =
            filterStatus === "all" ? true : order.status === filterStatus;

        const matchSearch = searchOrder
            ? String(order.id).includes(searchOrder)
            : true;

        return matchStatus && matchSearch;
    });

    return (
        <main className="min-h-screen bg-[#f8f6f2]">
            {/* NAVBAR */}
            <nav className="sticky top-0 z-50 border-b bg-white shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1c2433] text-white">
                            <FaReceipt />
                        </div>

                        <div>
                            <h1 className="text-xl font-black text-[#1c2433]">
                                Kasir Panel
                            </h1>
                            <p className="text-sm text-gray-500">
                                Halo, {user.name || "Kasir"}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 font-bold text-white transition hover:bg-red-600"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>
                </div>
            </nav>

            <section className="mx-auto max-w-7xl px-6 py-8">
                {/* HEADER */}
                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="text-3xl font-black text-[#1c2433]">
                            Customer Orders
                        </h2>

                        <p className="mt-1 text-gray-500">
                            Kelola pesanan customer dari self order kiosk.
                        </p>
                    </div>

                    <button
                        onClick={getOrders}
                        className="flex w-fit items-center gap-2 rounded-xl bg-[#1c2433] px-4 py-2.5 font-bold text-white transition hover:bg-amber-700"
                    >
                        <FaSyncAlt />
                        Refresh
                    </button>
                </div>

                {/* FILTER */}
                <div className="mb-5 rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-wrap gap-2">
                            {["all", "pending", "paid", "done", "cancel"].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`rounded-lg px-4 py-2 text-sm font-bold capitalize transition ${filterStatus === status
                                            ? "bg-[#1c2433] text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>

                        <div className="flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 lg:w-80">
                            <FaSearch className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search order ID..."
                                value={searchOrder}
                                onChange={(e) => setSearchOrder(e.target.value)}
                                className="w-full bg-transparent text-sm outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* TABLE */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                    {loading ? (
                        <div className="p-10 text-center font-bold text-gray-500">
                            Sedang memuat order...
                        </div>
                    ) : filteredOrders.length === 0 ? (
                        <div className="p-10 text-center">
                            <h3 className="text-xl font-black text-[#1c2433]">
                                Order tidak ditemukan
                            </h3>
                            <p className="mt-2 text-gray-500">
                                Coba ubah filter atau pencarian.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left">
                                <thead className="border-b bg-gray-50">
                                    <tr>
                                        <th className="px-5 py-4 text-sm font-black text-gray-500">
                                            Order
                                        </th>
                                        <th className="px-5 py-4 text-sm font-black text-gray-500">
                                            Total
                                        </th>
                                        <th className="px-5 py-4 text-sm font-black text-gray-500">
                                            Status
                                        </th>
                                        <th className="px-5 py-4 text-sm font-black text-gray-500">
                                            Detail
                                        </th>
                                        <th className="px-5 py-4 text-right text-sm font-black text-gray-500">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredOrders.map((order) => (
                                        <>
                                            <tr
                                                key={order.id}
                                                className="border-b transition hover:bg-[#faf7f2]"
                                            >
                                                <td className="px-5 py-4">
                                                    <p className="font-black text-[#1c2433]">
                                                        Order #{order.id}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        Customer order
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <p className="font-black text-amber-700">
                                                        Rp{" "}
                                                        {Number(order.totalPrice).toLocaleString("id-ID")}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full border px-3 py-1 text-sm font-bold ${statusBadge(
                                                            order.status
                                                        )}`}
                                                    >
                                                        {order.status}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <button
                                                        onClick={() =>
                                                            setOpenOrderId(
                                                                openOrderId === order.id ? null : order.id
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-sm font-bold text-gray-700 hover:bg-gray-200"
                                                    >
                                                        {openOrderId === order.id ? "Hide" : "View"}
                                                        {openOrderId === order.id ? (
                                                            <FaChevronUp />
                                                        ) : (
                                                            <FaChevronDown />
                                                        )}
                                                    </button>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => updateStatus(order.id, "pending")}
                                                            className="rounded-lg bg-yellow-50 px-3 py-2 text-sm font-bold text-yellow-700 hover:bg-yellow-100"
                                                        >
                                                            Pending
                                                        </button>

                                                        <button
                                                            onClick={() => updateStatus(order.id, "paid")}
                                                            className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700 hover:bg-blue-100"
                                                        >
                                                            Paid
                                                        </button>

                                                        <button
                                                            onClick={() => updateStatus(order.id, "done")}
                                                            className="rounded-lg bg-green-50 px-3 py-2 text-sm font-bold text-green-700 hover:bg-green-100"
                                                        >
                                                            Done
                                                        </button>

                                                        <button
                                                            onClick={() => updateStatus(order.id, "cancel")}
                                                            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>

                                            {openOrderId === order.id && (
                                                <tr className="border-b bg-[#faf7f2]">
                                                    <td colSpan="5" className="px-5 py-4">
                                                        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                                                            {(order.OrderItems || []).map((item) => (
                                                                <div
                                                                    key={item.id}
                                                                    className="flex items-center gap-3 rounded-xl bg-white p-3"
                                                                >
                                                                    {item.Product?.image && (
                                                                        <img
                                                                            src={`${API_URL}/uploads/${item.Product.image}`}
                                                                            alt={item.Product?.name}
                                                                            className="h-14 w-14 rounded-lg object-cover"
                                                                        />
                                                                    )}

                                                                    <div className="flex-1">
                                                                        <h4 className="font-black text-[#1c2433]">
                                                                            {item.Product?.name || "Product"}
                                                                        </h4>

                                                                        <p className="text-sm text-gray-500">
                                                                            {item.quantity} x Rp{" "}
                                                                            {Number(item.price).toLocaleString(
                                                                                "id-ID"
                                                                            )}
                                                                        </p>
                                                                    </div>

                                                                    <p className="text-sm font-black text-amber-700">
                                                                        Rp{" "}
                                                                        {(
                                                                            Number(item.price) * item.quantity
                                                                        ).toLocaleString("id-ID")}
                                                                    </p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}