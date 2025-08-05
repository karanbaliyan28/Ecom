import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cnfPassword, setCnfPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { signup, actionLoading } = useStore();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== cnfPassword) {
      setMessage("Passwords do not match");
      return;
    }

    setMessage("");

    const result = await signup(username, email, password, adminCode);
    
    if (result.success) {
      setMessage("Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } else {
      setMessage(result.error);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-900 text-white"
      style={{
        background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSignup}
          className="flex flex-col gap-2 bg-black bg-opacity-60 p-8 rounded-lg border border-purple-500"
        >
          <h1 className="text-3xl font-mono mb-4 text-center">
            Create an Account
          </h1>
          {message && (
            <div className="text-center mb-2 text-yellow-400">{message}</div>
          )}

          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="p-2 bg-black border border-purple-500 rounded"
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="p-2 bg-black border border-purple-500 rounded"
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="p-2 bg-black border border-purple-500 rounded"
          />

          <label htmlFor="cnfPassword">Confirm Password</label>
          <input
            type="password"
            id="cnfPassword"
            value={cnfPassword}
            onChange={(e) => setCnfPassword(e.target.value)}
            required
            className="p-2 bg-black border border-purple-500 rounded"
          />

          <label htmlFor="adminCode">Admin Code (Only Admin Admin)</label>
          <input
            type="text"
            id="adminCode"
            value={adminCode}
            onChange={(e) => setAdminCode(e.target.value)}
            className="p-2 bg-black border border-purple-500 rounded"
          />

          <button
            type="submit"
            disabled={actionLoading}
            className="p-2 mt-4 bg-purple-700 hover:bg-purple-800 rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {actionLoading ? "Signing Up..." : "Sign Up"}
          </button>

          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-400 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
