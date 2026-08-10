import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { API_URL } from "../../config";
import {
    FaLayerGroup,
    FaPlus,
    FaSyncAlt,
    FaTrash,
} from "react-icons/fa";

export default function AdminCategoryPage() {
    const token = localStorage.getItem("token");

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const [name, setName] = useState("");

    async function getCategories() {
        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/categories`);
            const result = await response.json();

            if (Array.isArray(result.data)) {
                setCategories(result.data);
            } else if (Array.isArray(result)) {
                setCategories(result);
            } else {
                setCategories([]);
            }
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setCategories([]);
            setLoading(false);
        }
    }

    useEffect(() => {
        getCategories();
    }, []);

    async function createCategory(e) {
        e.preventDefault();

        if (name.trim() === "") {
            Swal.fire({
                title: "Nama category wajib diisi",
                icon: "warning",
                confirmButtonColor: "#d97706",
            });
            return;
        }

        try {
            const formData = new FormData();
            formData.append("name", name);

            const response = await fetch(`${API_URL}/categories`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const result = await response.json();

            if (response.ok) {
                await Swal.fire({
                    title: "Berhasil!",
                    text: "Category berhasil ditambahkan.",
                    icon: "success",
                    confirmButtonColor: "#d97706",
                });

                setName("");
                setShowForm(false);
                getCategories();
            } else {
                Swal.fire({
                    title: "Gagal",
                    text: result.message || "Gagal menambahkan category",
                    icon: "error",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            console.error(error.message);

            Swal.fire({
                title: "Error",
                text: "Terjadi kesalahan saat menambahkan category",
                icon: "error",
                confirmButtonColor: "#dc2626",
            });
        }
    }

    async function deleteCategory(id) {
        const confirmDelete = await Swal.fire({
            title: "Hapus Category?",
            text: "Category akan dihapus permanen.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, hapus",
            cancelButtonText: "Batal",
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#9ca3af",
            reverseButtons: true,
        });

        if (!confirmDelete.isConfirmed) return;

        try {
            const response = await fetch(
                `${API_URL}/categories/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (response.ok) {
                await Swal.fire({
                    title: "Berhasil!",
                    text: "Category berhasil dihapus.",
                    icon: "success",
                    confirmButtonColor: "#d97706",
                });

                getCategories();
            } else {
                Swal.fire({
                    title: "Gagal",
                    text: result.message || "Gagal menghapus category",
                    icon: "error",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            console.error(error.message);

            Swal.fire({
                title: "Error",
                text: "Terjadi kesalahan saat menghapus category",
                icon: "error",
                confirmButtonColor: "#dc2626",
            });
        }
    }

    return (
        <div>
            {/* HEADER */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="text-3xl font-black text-[#1c2433]">
                        Admin Categories
                    </h1>

                    <p className="text-gray-500">
                        Kelola category menu coffee shop.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={getCategories}
                        className="flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 font-bold text-gray-700 hover:bg-gray-200"
                    >
                        <FaSyncAlt />
                        Refresh
                    </button>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-2 rounded-xl bg-[#1c2433] px-4 py-2.5 font-bold text-white hover:bg-amber-700"
                    >
                        <FaPlus />
                        Add Category
                    </button>
                </div>
            </div>

            {/* FORM CREATE */}
            {showForm && (
                <form
                    onSubmit={createCategory}
                    className="mb-6 rounded-2xl bg-white p-5 shadow-sm"
                >
                    <h2 className="mb-4 text-xl font-black text-[#1c2433]">
                        Tambah Category
                    </h2>

                    <div>
                        <label className="mb-2 block font-bold text-gray-700">
                            Nama Category
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Coffee"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                        />
                    </div>

                    <div className="mt-5 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setName("");
                                setShowForm(false);
                            }}
                            className="rounded-xl bg-gray-100 px-5 py-3 font-bold text-gray-700 hover:bg-gray-200"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-amber-600 px-5 py-3 font-bold text-white hover:bg-amber-700"
                        >
                            Save Category
                        </button>
                    </div>
                </form>
            )}

            {/* CATEGORY TABLE */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {loading ? (
                    <div className="p-10 text-center font-bold text-gray-500">
                        Sedang memuat category...
                    </div>
                ) : categories.length === 0 ? (
                    <div className="p-10 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                            <FaLayerGroup />
                        </div>

                        <h3 className="text-xl font-black text-[#1c2433]">
                            Belum ada category
                        </h3>

                        <p className="mt-2 text-gray-500">
                            Tambahkan category terlebih dahulu.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left">
                            <thead className="border-b bg-gray-50">
                                <tr>
                                    <th className="px-5 py-4 text-sm font-black text-gray-500">
                                        ID
                                    </th>

                                    <th className="px-5 py-4 text-sm font-black text-gray-500">
                                        Category Name
                                    </th>

                                    <th className="px-5 py-4 text-right text-sm font-black text-gray-500">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category) => (
                                    <tr
                                        key={category.id}
                                        className="border-b transition hover:bg-[#faf7f2]"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-black text-[#1c2433]">
                                                #{category.id}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-700">
                                                {category.name}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4 text-right">
                                            <button
                                                onClick={() =>
                                                    deleteCategory(category.id)
                                                }
                                                className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-100"
                                            >
                                                <FaTrash />
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}