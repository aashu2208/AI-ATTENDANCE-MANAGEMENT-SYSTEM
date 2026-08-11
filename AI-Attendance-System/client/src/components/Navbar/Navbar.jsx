function Navbar() {
  const admin = JSON.parse(localStorage.getItem("admin"));

  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8">

      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h2>

        <p className="text-sm text-gray-500">
          Manage your attendance system
        </p>
      </div>

      <div className="flex items-center gap-4">

        <button className="text-xl">
          🔔
        </button>

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            {admin?.name?.charAt(0).toUpperCase() || "A"}
          </div>

          <div>

            <p className="font-semibold text-gray-800">
              {admin?.name || "Admin"}
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;