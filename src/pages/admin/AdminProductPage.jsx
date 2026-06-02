import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
    FaPlus,
    FaSyncAlt,
    FaTrash,
    FaBox,
} from "react-icons/fa";

export default function AdminProductPage() {
    const token = localStorage.getItem("token");

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        name: "",
        price: "",
        categoryId: "",
        description: "",
        image: null,
    });

    async function getProducts() {
        try {
            setLoading(true);

            const response = await fetch("http://localhost:4000/product");
            const result = await response.json();

            setProducts(result.data || []);
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setProducts([]);
            setLoading(false);
        }
    }

    async function getCategories() {
        try {
            const response = await fetch("http://localhost:4000/categories");
            const result = await response.json();

            setCategories(result.data || []);
        } catch (error) {
            console.error(error.message);
            setCategories([]);
        }
    }

    useEffect(() => {
        getProducts();
        getCategories();
    }, []);

    function resetForm() {
        setForm({
            name: "",
            price: "",
            categoryId: "",
            description: "",
            image: null,
        });
    }

    function handleChange(e) {
        const { name, value, files } = e.target;

        if (name === "image") {
            setForm({
                ...form,
                image: files[0],
            });
        } else {
            setForm({
                ...form,
                [name]: value,
            });
        }
    }

    async function createProduct(e) {
        e.preventDefault();

        if (!form.image) {
            Swal.fire({
                title: "Gambar wajib diisi",
                icon: "warning",
                confirmButtonColor: "#d97706",
            });
            return;
        }

        try {
            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("price", form.price);
            formData.append("categoryId", form.categoryId);
            formData.append("description", form.description);
            formData.append("image", form.image);

            const response = await fetch("http://localhost:4000/product", {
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
                    text: "Product berhasil ditambahkan.",
                    icon: "success",
                    confirmButtonColor: "#d97706",
                });

                resetForm();
                setShowForm(false);
                getProducts();
            } else {
                Swal.fire({
                    title: "Gagal",
                    text: result.message || "Gagal menambahkan product",
                    icon: "error",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            console.error(error.message);

            Swal.fire({
                title: "Error",
                text: "Terjadi kesalahan saat menambahkan product",
                icon: "error",
                confirmButtonColor: "#dc2626",
            });
        }
    }

    async function deleteProduct(id) {
        const confirmDelete = await Swal.fire({
            title: "Hapus Product?",
            text: "Product akan dihapus permanen.",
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
            const response = await fetch(`http://localhost:4000/product/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                await Swal.fire({
                    title: "Berhasil!",
                    text: "Product berhasil dihapus.",
                    icon: "success",
                    confirmButtonColor: "#d97706",
                });

                getProducts();
            } else {
                Swal.fire({
                    title: "Gagal",
                    text: result.message || "Gagal menghapus product",
                    icon: "error",
                    confirmButtonColor: "#dc2626",
                });
            }
        } catch (error) {
            console.error(error.message);

            Swal.fire({
                title: "Error",
                text: "Terjadi kesalahan saat menghapus product",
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
                        Admin Products
                    </h1>

                    <p className="text-gray-500">
                        Kelola menu product coffee shop.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={getProducts}
                        className="flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 font-bold text-gray-700 hover:bg-gray-200"
                    >
                        <FaSyncAlt />
                        Refresh
                    </button>

                    <button
                        onClick={() => {
                            resetForm();
                            setShowForm(!showForm);
                        }}
                        className="flex items-center gap-2 rounded-xl bg-[#1c2433] px-4 py-2.5 font-bold text-white hover:bg-amber-700"
                    >
                        <FaPlus />
                        Add Product
                    </button>
                </div>
            </div>

            {/* FORM CREATE */}
            {showForm && (
                <form
                    onSubmit={createProduct}
                    className="mb-6 rounded-2xl bg-white p-5 shadow-sm"
                >
                    <h2 className="mb-4 text-xl font-black text-[#1c2433]">
                        Tambah Product
                    </h2>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block font-bold text-gray-700">
                                Nama Product
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                                placeholder="Cappuccino"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-bold text-gray-700">
                                Harga
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                                placeholder="25000"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-bold text-gray-700">
                                Category
                            </label>

                            <select
                                name="categoryId"
                                value={form.categoryId}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                                required
                            >
                                <option value="">Pilih Category</option>

                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block font-bold text-gray-700">
                                Image
                            </label>

                            <input
                                type="file"
                                name="image"
                                onChange={handleChange}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="mb-2 block font-bold text-gray-700">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500"
                            placeholder="Espresso dengan susu dan foam"
                            rows="3"
                        />
                    </div>

                    <div className="mt-5 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                resetForm();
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
                            Save Product
                        </button>
                    </div>
                </form>
            )}

            {/* PRODUCT TABLE */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                {loading ? (
                    <div className="p-10 text-center font-bold text-gray-500">
                        Sedang memuat product...
                    </div>
                ) : products.length === 0 ? (
                    <div className="p-10 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                            <FaBox />
                        </div>

                        <h3 className="text-xl font-black text-[#1c2433]">
                            Belum ada product
                        </h3>

                        <p className="mt-2 text-gray-500">
                            Tambahkan product terlebih dahulu.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left">
                            <thead className="border-b bg-gray-50">
                                <tr>
                                    <th className="px-5 py-4 text-sm font-black text-gray-500">
                                        Product
                                    </th>
                                    <th className="px-5 py-4 text-sm font-black text-gray-500">
                                        Category
                                    </th>
                                    <th className="px-5 py-4 text-sm font-black text-gray-500">
                                        Price
                                    </th>
                                    <th className="px-5 py-4 text-right text-sm font-black text-gray-500">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="border-b transition hover:bg-[#faf7f2]"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={`http://localhost:4000/uploads/${product.image}`}
                                                    alt={product.name}
                                                    className="h-16 w-16 rounded-xl object-cover"
                                                />

                                                <div>
                                                    <p className="font-black text-[#1c2433]">
                                                        {product.name}
                                                    </p>

                                                    <p className="line-clamp-1 text-sm text-gray-500">
                                                        {product.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-700">
                                                {product.Category?.name || "-"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="font-black text-amber-700">
                                                Rp {Number(product.price).toLocaleString("id-ID")}
                                            </p>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <button
                                                onClick={() => deleteProduct(product.id)}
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