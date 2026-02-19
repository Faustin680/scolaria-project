import { useNavigate } from "react-router-dom";
import { useUserRole } from "../hooks/useUserRole";
import { useEffect } from "react";
import { SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

export default function Home() {
  const { role, isLoading } = useUserRole();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && role) {
      // Redirection intelligente en fonction du rôle
      const routes = {
        admin: "/admin/dashboard",
        teacher: "/teacher/dashboard",
        parent: "/parent/dashboard",
        student: "/student/dashboard",
      };
      navigate(routes[role] || "/student/dashboard", { replace: true });
    }
  }, [role, isLoading, navigate]);

  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Bienvenue sur Scolaria</h1>
          <p className="text-gray-600">Redirection en cours...</p>
        </div>
      </div>
    </>
  );
}
