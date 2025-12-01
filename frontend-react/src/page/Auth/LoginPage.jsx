import { motion } from "framer-motion";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Login } from "../../../Redux/ActionTypes";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => state.auth);

  function handleForm(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    const userData = {
      email: email,
      password: password,
    };

    console.log("Attempting login with:", userData);

    dispatch(
      Login(userData, () => {
        console.log("Login callback executed - navigating to dashboard");
        navigate("/dashboard");
      })
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-100 via-white to-emerald-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 backdrop-blur-lg border border-emerald-100"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-emerald-700">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Login to access your dashboard</p>
        </div>

        {/* ✅ Safe error rendering */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-start gap-2"
          >
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
            <span className="text-sm">
              {typeof error === "string"
                ? error
                : "An error occurred. Please try again."}
            </span>
          </motion.div>
        )}

        <form className="space-y-5" onSubmit={handleForm}>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Email
            </label>
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border-gray-300 focus:ring-2 focus:ring-emerald-400"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <Input
                type={visible ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl border-gray-300 focus:ring-2 focus:ring-emerald-400 pr-10"
                disabled={loading}
                required
              />
              {visible ? (
                <EyeOff
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-emerald-600 transition"
                  onClick={() => setVisible(false)}
                  size={20}
                />
              ) : (
                <Eye
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-emerald-600 transition"
                  onClick={() => setVisible(true)}
                  size={20}
                />
              )}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full rounded-xl py-3 text-lg bg-emerald-600 hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Sign up
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
