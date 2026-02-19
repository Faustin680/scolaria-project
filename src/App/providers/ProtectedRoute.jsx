import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";
import { useUserRole } from "../../hooks/useUserRole";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { role, isLoading } = useUserRole();

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Chargement...</div>;
  }

  return (
    <>
      <SignedIn>
        {requiredRole && role !== requiredRole ? (
          <Navigate to="/" replace />
        ) : (
          children
        )}
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
};
