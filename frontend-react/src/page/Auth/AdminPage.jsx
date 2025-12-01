import { motion } from "framer-motion";
import { Users } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-emerald-100 via-white to-emerald-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border border-emerald-100 text-center max-w-lg w-full"
      >
        <Users className="mx-auto w-16 h-16 text-emerald-600 mb-4 animate-pulse" />
        <h1 className="text-3xl font-bold text-emerald-700 mb-2">
          Admin Panel
        </h1>
        <p className="text-gray-500 mb-6">
          Welcome, Admin! Manage users, settings, and access controls from here.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-xl transition">
            Manage Users
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-xl transition">
            Settings
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-xl transition">
            Reports
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-xl transition">
            Logs
          </button>
        </div>
      </motion.div>
    </div>
  );
}
