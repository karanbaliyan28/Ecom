import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import useStore from "../store/useStore";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login, actionLoading } = useStore();

  const handleLogin = async (e) => {
    e.preventDefault();

    const result = await login(email, password);
    
    if (result.success) {
      toast.success(`Welcome ${result.data.user.username}`, {
        description: "Redirecting to your dashboard...",
      });

      setTimeout(() => {
        navigate(result.data.user.role === "admin" ? "/admin" : "/profile");
      }, 1200);
    } else {
      toast.error("Login Failed", {
        description: result.error,
      });
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-900"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Card className="w-full max-w-md bg-black/70 border border-purple-500 text-white">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-mono">
            Login
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-black border-purple-500 text-white"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-black border-purple-500 text-white"
              />
            </div>

            <Button
              type="submit"
              disabled={actionLoading}
              className="bg-purple-700 hover:bg-purple-800 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {actionLoading ? "Logging in..." : "Login"}
            </Button>

            <p className="text-center text-sm mt-4">
              Don't have an account?{" "}
              <Link to="/signup" className="text-purple-400 hover:underline">
                Sign Up
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginPage;
