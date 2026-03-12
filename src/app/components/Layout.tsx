import { Outlet, Link, useLocation } from "react-router";
import { Home, Search, Heart, Settings, UserCircle } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
              <Home className="w-6 h-6" />
              Dashboard
            </Link>
            <nav className="flex gap-6">
              <Link
                to="/"
                className={`py-2 border-b-2 transition-colors ${
                  location.pathname === "/"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Home
              </Link>
              <Link
                to="/compare"
                className={`py-2 border-b-2 transition-colors ${
                  location.pathname === "/compare"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                Compare Locations
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <UserCircle className="w-8 h-8 text-gray-600" />
            <div className="w-10 h-10 rounded-full bg-pink-400 flex items-center justify-center text-white">
              A
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-[calc(100vh-73px)]">
          <nav className="p-4 space-y-2">
            <Link
              to="/"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === "/"
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Home className="w-5 h-5" />
              Home
            </Link>
            <Link
              to="/search"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/search")
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Search className="w-5 h-5" />
              Search
            </Link>
            <Link
              to="/favorites"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/favorites")
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Heart className="w-5 h-5" />
              Favorites
            </Link>
            <Link
              to="/settings"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive("/settings")
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
