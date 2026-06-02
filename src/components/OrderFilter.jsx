import { FaSearch } from "react-icons/fa";

export default function OrderFilter({
    filterStatus,
    setFilterStatus,
    searchOrder,
    setSearchOrder,
}) {
    const statuses = ["all", "pending", "paid", "done", "cancel"];

    return (
        <div className="mb-6 rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-3">
                    {statuses.map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`rounded-xl px-5 py-3 font-bold capitalize transition ${filterStatus === status
                                    ? "bg-[#1c2433] text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                <div className="flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 lg:w-80">
                    <FaSearch className="text-gray-400" />

                    <input
                        type="text"
                        placeholder="Search order ID..."
                        value={searchOrder}
                        onChange={(e) => setSearchOrder(e.target.value)}
                        className="w-full bg-transparent outline-none"
                    />
                </div>
            </div>
        </div>
    );
}