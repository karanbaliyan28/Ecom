import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "sonner";

// Import your pages and the new layout
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AdminPage from "./pages/AdminPage";
import ProfilePage from "./pages/ProfilePage";
import Layout from "./components/Layout/Layout";

// A component to protect routes that require authentication
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("currentUser"));
  
  // Check if both token and user exist
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes that do not have the main layout/navbar */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected routes that will have the main layout and navbar */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Redirect root path to a default page (e.g., login or profile if logged in) */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Fallback for any routes that don't match */}
        <Route
          path="*"
          element={
            <div className="flex items-center justify-center h-screen bg-slate-900 text-white">
              <h1 className="text-4xl font-bold">404: Page Not Found</h1>
            </div>
          }
        />
      </Routes>
      <Toaster richColors position="top-right" />
    </Router>
  );
}

export default App;
