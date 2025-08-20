import React, { useState } from "react";
import "../shake.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [matchMessage, setMatchMessage] = useState("");
  const [shake, setShake] = useState(false);

  const clearFieldError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  };

  const handleNameChange = (e) => {
    setFormData((p) => ({ ...p, name: e.target.value }));
    clearFieldError("name");
  };

  const handleEmailChange = (e) => {
    setFormData((p) => ({ ...p, email: e.target.value }));
    clearFieldError("email");
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, password: value }));
    clearFieldError("password");

    // update live status vs existing confirmPassword
    if (prevConfirmOk(value, formData.confirmPassword)) {
      setMatchMessage(
        value && formData.confirmPassword && value === formData.confirmPassword
          ? "Passwords match ✅"
          : formData.confirmPassword
          ? "Good so far ✅"
          : ""
      );
    } else if (formData.confirmPassword) {
      setMatchMessage("Mismatch ❌");
    } else {
      setMatchMessage("");
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    const password = formData.password;

    // Allow typing only if confirm matches the password prefix
    if (password.startsWith(value)) {
      setFormData((prev) => ({ ...prev, confirmPassword: value }));
      setShake(false);
      clearFieldError("confirmPassword");
      setMatchMessage(
        value.length === password.length &&
          value === password &&
          value.length > 0
          ? "Passwords match ✅"
          : value.length > 0
          ? "Good so far ✅"
          : ""
      );
    } else {
      // block update + shake
      setShake(true);
      setMatchMessage("Mismatch ❌");
      setTimeout(() => setShake(false), 500);
    }
  };

  const prevConfirmOk = (pwd, confirm) =>
    confirm ? pwd.startsWith(confirm) : true;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Signup successful!");
      // submit here
    }
  };

  return (
    <div className="flex flex-col bg-white/20 backdrop-blur-lg border border-white/30 rounded-xl p-8 shadow-lg justify-center items-center">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h2 className="text-2xl font-semibold text-white text-center">
          Sign Up
        </h2>

        {/* Name */}
        <div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleNameChange}
            className="w-full px-4 py-2 rounded-lg bg-white/60 text-gray-800 placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleEmailChange}
            className="w-full px-4 py-2 rounded-lg bg-white/60 text-gray-800 placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handlePasswordChange}
            className="w-full px-4 py-2 rounded-lg bg-white/60 text-gray-800 placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleConfirmPasswordChange}
            className={`w-full px-4 py-2 rounded-lg bg-white/60 text-gray-800 placeholder-gray-500 outline-none focus:ring-2 focus:ring-blue-400 ${
              shake ? "shake" : ""
            }`}
          />
          {matchMessage && (
            <p
              className={`text-sm mt-1 ${
                matchMessage.includes("✅") ? "text-green-500" : "text-red-500"
              }`}
            >
              {matchMessage}
            </p>
          )}
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-300"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;
