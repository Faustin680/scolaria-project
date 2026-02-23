import { Outlet, NavLink } from "react-router-dom";
import { useUser, SignOutButton } from "@clerk/clerk-react";

export default function AdminLayout() {
  const { user } = useUser();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-blue-700 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-10 tracking-wide">
          Scolaria
        </h2>

        <nav className="flex flex-col gap-3">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-white text-blue-700 font-semibold"
                  : "hover:bg-blue-600"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
  to="/admin/users"
  className={({ isActive }) =>
    `px-4 py-2 rounded-lg transition ${
      isActive
        ? "bg-white text-blue-700 font-semibold"
        : "hover:bg-blue-600"
    }`
  }
>
  Utilisateurs
</NavLink>
        </nav>

        <div className="mt-auto text-sm opacity-70">
          © 2026 Scolaria
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Administration
            </h1>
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
      </main>
    </div>
  );
}