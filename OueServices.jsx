import React, { useState } from "react";

const OueServices = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!identifier.trim()) e.identifier = "Enter mobile number or email";
    if (!password) e.password = "Enter password";
    else if (password.length < 4)
      e.password = "Password must be at least 4 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert(`Logged in as ${identifier}`);
    }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl rounded-xl overflow-hidden">
        {/* Left promo column */}
        <div className="hidden md:flex flex-col justify-center items-start p-10 bg-gradient-to-b from-[#1E3A9A] via-[#4870eb] to-[#396cab] text-white">
          <h2 className="text-3xl font-extrabold mb-4">Welcome to Tekisky</h2>
          <p className="mb-6 text-sm opacity-90">
            Login to view your orders, wishlist and personalized offers. Quick,
            secure and delightful shopping.
          </p>
          <ul className="text-sm space-y-2">
            <li>• Fast checkout</li>
            <li>• Save addresses & cards</li>
            <li>• Exclusive member deals</li>
          </ul>
          <div className="mt-8">
            <div className="inline-block bg-yellow-400 text-blue-800 font-bold px-4 py-2 rounded-lg shadow">
              Sign up now
            </div>
          </div>
        </div>

        {/* Right form column */}
        <div className="bg-white p-10 sm:p-12 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-2">Login</h3>
          <p className="text-sm text-gray-500 mb-6">
            Enter your mobile number/email and password to continue
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Mobile number or email
              </label>
              <input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter mobile number or email"
                className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  errors.identifier ? "border-red-400" : "border-gray-200"
                }`}
              />
              {errors.identifier && (
                <p className="text-xs text-red-500 mt-1">{errors.identifier}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className={`w-full rounded-md border px-3 py-2 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    errors.password ? "border-red-400" : "border-gray-200"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span className="text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-blue-600 hover:underline">
                Forgot?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 text-blue-800 font-semibold px-4 py-2 rounded-md shadow hover:brightness-95 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <div className="text-xs text-gray-400">OR</div>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="border rounded-md px-3 py-2 text-sm"
              >
                Login with OTP
              </button>
              <button
                type="button"
                className="border rounded-md px-3 py-2 text-sm"
              >
                Continue with Google
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-2">
              New to ShopEasy?{" "}
              <button type="button" className="text-blue-600 font-medium">
                Create an account
              </button>
            </p>
          </form>

          <div className="mt-6 text-xs text-gray-400">
            By continuing, you agree to our Terms & Conditions and Privacy
            Policy.
          </div>
        </div>
      </div>
    </div>
  );
};

export default OueServices;
