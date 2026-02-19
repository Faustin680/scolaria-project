import { Outlet, Link } from "react-router-dom";
import { UserButton, useUser, useClerk } from "@clerk/clerk-react";

export default function TeacherLayout() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-800 text-white shadow-lg">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Scolaria</h1>
          <p className="text-sm text-indigo-400 mt-1">Espace Enseignant</p>
        </div>

        <nav className="mt-6">
          <Link
            to="/teacher/dashboard"
            className="block px-4 py-2 hover:bg-indigo-700 transition"
          >
            📚 Mes Cours
          </Link>
          <Link
            to="/teacher/students"
            className="block px-4 py-2 hover:bg-indigo-700 transition"
          >
            👥 Mes Élèves
          </Link>
          <Link
            to="/teacher/grades"
            className="block px-4 py-2 hover:bg-indigo-700 transition"
          >
            📝 Notes
          </Link>
          <Link
            to="/teacher/messages"
            className="block px-4 py-2 hover:bg-indigo-700 transition"
          >
            💬 Messages
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Espace Enseignant</h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user?.primaryEmailAddress?.emailAddress}</span>
              <UserButton afterSignOutUrl="/login" />
              <button
                onClick={async () => {
                  try {
                    await signOut();
                  } catch (e) {
                    console.error("Sign out failed", e);
                  }
                }}
                className="text-sm text-gray-600 hover:underline"
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
