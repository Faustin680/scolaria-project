import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

export default function Home() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  const role = user?.publicMetadata?.role;

  if (role === "admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (role === "parent") {
    return <Navigate to="/parent/dashboard" replace />;
  }

  if (role === "teacher") {
    return <Navigate to="/teacher/dashboard" replace />;
  }

  if (role === "student") {
    return <Navigate to="/student/dashboard" replace />;
  }

  return <Navigate to="/sign-in" replace />;
}