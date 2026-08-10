import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { API_URL } from "../../config";

import Swal from "sweetalert2";
import {
    FaChevronDown,
    FaChevronUp,
    FaSyncAlt,
    FaTrash,
    FaFileExcel,
} from "react-icons/fa";

export default function AdminOrderPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openOrderId, setOpenOrderId] = useState(null);

    const token = localStorage.getItem("token");

    async function getOrders() {
        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();
            const data = result.data || [];

            const sortedOrders = data.sort((a, b) => b.id - a.id);

            setOrders(sortedOrders);
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setOrders([]);
            setLoading(false);
        }
    }

    function exportExcel() {
        if (orders.length === 0) {
            Swal.fire({
                title: "Data kosong",
                text: "Tidak ada order untuk diexport.",
                icon: "warning",
                confirmButtonColor: "#d97706",
            });
            return;
        }

        const exportData = orders.map((order) => {
            const items = (order.OrderItems || [])
                .map((item) => {
                    const productName = item.Product?.name || "Product";
                    return `${productName} x${item.quantity}`;
                })
                .join(", ");

            return {
                "Order ID": order.id,
                "Items": items,
                "Total Price": order.totalPrice,
                "Status": order.status,
                "Created At": order.createdAt,
            };
        });

        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");

        XLSX.writeFile(workbook, "laporan-orders.xlsx");
    }

    async function deleteOrder(id) {
        const resultConfirm = await Swal.fire({
            title: "Hapus Order?",
            text: `Order #${id} akan dihapus permanen.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#9ca3af",
            confirmButtonText: "Ya, hapus",
            cancelButtonText: "Batal",
            reverseButtons: true,
            background: "#ffffff",
            color: "#1c2433",
            borderRadius: 16,
        });

        if (!resultConfirm.isConfirmed) return;

        try {
            const response = await fetch(`${API_URL}/orders/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                await Swal.fire({
                    title: "Berhasil!",
                    text: `Order #${id} berhasil dihapus.`,
                    icon: "success",
                    confirmButtonColor: "#d97706",
                    confirmButtonText: "OK",
                    borderRadius: 16,
                });

                getOrders();
            } else {
                Swal.fire({
                    title: "Gagal",
                    text: result.message || "Gagal menghapus order",
                    icon: "error",
                    confirmButtonColor: "#dc2626",
                    borderRadius: 16,
                });
            }
        } catch (error) {
            console.error(error.message);

            Swal.fire({
                title: "Error",
                text: "Terjadi kesalahan saat menghapus order",
                icon: "error",
                confirmButtonColor: "#dc2626",
                borderRadius: 16,
            });
        }
    }

    useEffect(() => {
        getOrders();
    }, []);

    function statusBadge(status) {
        if (status === "pending") {
            return "bg-yellow-50 text-yellow-700 border-yellow-200";
        }

        if (status === "paid") {
            return "bg-blue-50 text-blue-700 border-blue-200";
        }

        if (status === "done") {
            return "bg-green-50 text-green-700 border-green-200";
        }

        if (status === "cancel") {
            return "bg-red-50 text-red-700 border-red-200";
        }

        return "bg-gray-50 text-gray-700 border-gray-200";
    }

    return (
        <div>
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="text-3xl font-black text-[#1c2433]">
                        Admin Orders
                    </h1>

                    <p className="text-gray-500">
                        Lihat data order dan hapus order jika diperlukan.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={exportExcel}
                        className="flex w-fit items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 font-bold text-white hover:bg-green-700"
                    >
                        <FaFileExcel />
                        Export Excel
                    </button>

                    <button
                        onClick={getOrders}
                        className="flex w-fit items-center gap-2 rounded-xl bg-[#1c2433] px-4 py-2.5 font-bold text-white hover:bg-amber-700">
                        <FaSyncAlt />
                        Refresh
                    </button>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {loading ? (
                    <div className="p-10 text-center font-bold text-gray-500">
                        Sedang memuat order...
                    </div>
                ) : orders.length === 0 ? (
                    <div className="p-10 text-center">
                        <h3 className="text-xl font-black text-[#1c2433]">
                            Belum ada order
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Data order customer akan muncul di sini.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">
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
                                {orders.map((order) => (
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
                                                    {Number(order.totalPrice).toLocaleString(
                                                        "id-ID"
                                                    )}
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

                                            <td className="px-5 py-4 text-right">
                                                <button
                                                    onClick={() => deleteOrder(order.id)}
                                                    className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-100"
                                                >
                                                    <FaTrash />
                                                    Delete
                                                </button>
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
        </div>
    );
}   