import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-100 via-white to-emerald-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border border-emerald-100 text-center max-w-sm"
      >
        <AlertTriangle className="mx-auto text-emerald-600 w-16 h-16 mb-4 animate-pulse" />
        <h1 className="text-3xl font-bold text-emerald-700 mb-2">
          Unauthorized
        </h1>
        <p className="text-gray-500 mb-6">
          You do not have permission to access this page.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-xl transition"
        >
          Go Back
        </button>
      </motion.div>
    </div>
  );
}
