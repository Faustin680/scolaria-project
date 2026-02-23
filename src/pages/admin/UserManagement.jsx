import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SignIn, SignUp } from "@clerk/clerk-react";

import AdminLayout from "@/layouts/AdminLayout";
import AdminDashboard from "@/features/admin/pages/Dashboard";
import UsersPage from "@/features/admin/pages/UsersPage";
import ParentDashboard from "@/features/parent/pages/Dashboard";
import StudentDashboard from "@/features/parent/pages/Dashboard";
import Home from "@/features/common/pages/Home";
import ProtectedRoute from "@/App/providers/ProtectedRoute";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth */}
        <Route
          path="/sign-in/*"
          element={
            <SignIn
              routing="path"
              path="/sign-in"
              afterSignInUrl="/"
              afterSignUpUrl="/"
            />
          }
        />

        <Route
          path="/sign-up/*"
          element={
            <SignUp
              routing="path"
              path="/sign-up"
              afterSignUpUrl="/"
              afterSignInUrl="/"
            />
          }
        />

        {/* Home intelligent */}
        <Route path="/" element={<Home />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
        </Route>

        {/* Parent */}
        <Route
          path="/parent/dashboard"
          element={
            <ProtectedRoute role="parent">
              <ParentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Student */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />


        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}