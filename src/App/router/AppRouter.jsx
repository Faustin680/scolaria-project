import { createBrowserRouter, Navigate } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
import Login from "../../pages/Login.jsx";
import Home from "../../pages/Home.jsx";

// Layouts
import AdminLayout from "../../layouts/AdminLayout";
import TeacherLayout from "../../layouts/TeacherLayout";
import ParentLayout from "../../layouts/ParentLayout";
import StudentLayout from "../../layouts/StudentLayout";

// Pages
import AdminDashboard from "../../pages/admin/Dashboard";
import UserManagement from "../../pages/admin/UserManagement";
import TeacherDashboard from "../../pages/teacher/Dashboard";
import ParentDashboard from "../../pages/parent/Dashboard";
import StudentDashboard from "../../pages/student/Dashboard";

// Protected Route Component
const ProtectedApp = ({ children }) => (
  <>
    <SignedIn>{children}</SignedIn>
    <SignedOut>
      <RedirectToSignIn />
    </SignedOut>
  </>
);

// Role-based protection (client-side). Server-side still enforces roles.
import { useUser } from "@clerk/clerk-react";
import { useUserRole } from "../../hooks/useUserRole";

const RequireRole = ({ children, requiredRole }) => {
  const { isLoaded } = useUser();
  const { role, isLoading } = useUserRole();

  if (!isLoaded || isLoading) {
    return <div className="flex items-center justify-center h-screen">Chargement...</div>;
  }

  if (!requiredRole) return children;

  if (role === requiredRole) return children;

  return <Navigate to="/" replace />;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },

  // Admin Routes
  {
    path: "/admin",
    element: (
      <ProtectedApp>
        <RequireRole requiredRole="admin">
          <AdminLayout />
        </RequireRole>
      </ProtectedApp>
    ),
    children: [
      { path: "dashboard", element: <AdminDashboard /> },
      { path: "users", element: <UserManagement /> },
      { path: "settings", element: <div className="p-6"><h1 className="text-2xl font-bold">Paramètres</h1></div> },
    ],
  },

  // Teacher Routes
  {
    path: "/teacher",
    element: (
      <ProtectedApp>
        <RequireRole requiredRole="teacher">
          <TeacherLayout />
        </RequireRole>
      </ProtectedApp>
    ),
    children: [
      { path: "dashboard", element: <TeacherDashboard /> },
      { path: "students", element: <div className="p-6"><h1 className="text-2xl font-bold">Mes Élèves</h1></div> },
      { path: "grades", element: <div className="p-6"><h1 className="text-2xl font-bold">Gestion des Notes</h1></div> },
      { path: "messages", element: <div className="p-6"><h1 className="text-2xl font-bold">Messages</h1></div> },
    ],
  },

  // Parent Routes
  {
    path: "/parent",
    element: (
      <ProtectedApp>
        <RequireRole requiredRole="parent">
          <ParentLayout />
        </RequireRole>
      </ProtectedApp>
    ),
    children: [
      { path: "dashboard", element: <ParentDashboard /> },
      { path: "progress", element: <div className="p-6"><h1 className="text-2xl font-bold">Progression des Enfants</h1></div> },
      { path: "messages", element: <div className="p-6"><h1 className="text-2xl font-bold">Messages</h1></div> },
      { path: "documents", element: <div className="p-6"><h1 className="text-2xl font-bold">Documents</h1></div> },
    ],
  },

  // Student Routes
  {
    path: "/student",
    element: (
      <ProtectedApp>
        <RequireRole requiredRole="student">
          <StudentLayout />
        </RequireRole>
      </ProtectedApp>
    ),
    children: [
      { path: "dashboard", element: <StudentDashboard /> },
      { path: "grades", element: <div className="p-6"><h1 className="text-2xl font-bold">Mes Notes</h1></div> },
      { path: "homework", element: <div className="p-6"><h1 className="text-2xl font-bold">Mes Devoirs</h1></div> },
      { path: "messages", element: <div className="p-6"><h1 className="text-2xl font-bold">Messages</h1></div> },
    ],
  },
]);

export default router;
