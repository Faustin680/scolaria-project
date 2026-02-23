import { Outlet } from "react-router-dom";
import { SignOutButton, useUser } from "@clerk/clerk-react";

export default function MainLayout({ title }) {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-sm text-gray-500">
            {user?.primaryEmailAddress?.emailAddress}
          </p>
        </div>

        <SignOutButton redirectUrl="/sign-in">
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition">
            Se déconnecter
          </button>
        </SignOutButton>
      </div>

      <Outlet />
    </div>
  );
}