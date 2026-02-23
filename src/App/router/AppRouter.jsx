import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SignIn, SignUp, useUser } from "@clerk/clerk-react";
import AdminLayout from "@/layouts/AdminLayout";
import ProtectedRoute from "@/App/providers/ProtectedRoute";

import Home from "@/features/common/pages/Home";

import AdminDashboard from "@/features/admin/pages/Dashboard";
import UsersPage from "@/features/admin/pages/UsersPage";

import ParentDashboard from "@/features/parent/pages/Dashboard";
import StudentDashboard from "@/features/Student/pages/Dashboard";

import MainLayout from "@/layouts/MainLayout";


function SignInPage() {
  const { isSignedIn } = useUser();

  if (isSignedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <SignIn
      routing="path"
      path="/sign-in"
      afterSignInUrl="/"
      afterSignUpUrl="/"
    />
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ================= */}
        <Route path="/sign-in/*" element={<SignInPage />} />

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

        {/* ================= HOME INTELLIGENT ================= */}
        <Route path="/" element={<Home />} />

        {/* ================= ADMIN ================= */}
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

        {/* ================= PARENT ================= */}
       <Route
  path="/parent"
  element={
    <ProtectedRoute role="parent">
      <MainLayout title="Parent Dashboard" />
    </ProtectedRoute>
  }
>
  <Route path="dashboard" element={<ParentDashboard />} />
</Route>
         {/* ================= STUDENT ================= */}
<Route
  path="/student"
  element={
    <ProtectedRoute role="student">
      <MainLayout title="Student Dashboard" />
    </ProtectedRoute>
  }
>
  <Route path="dashboard" element={<StudentDashboard />} />
</Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}