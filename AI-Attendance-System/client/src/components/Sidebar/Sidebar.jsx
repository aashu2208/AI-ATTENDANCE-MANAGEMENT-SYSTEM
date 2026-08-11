import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "📊",
    },
    {
      name: "Students",
      path: "/students",
      icon: "👨‍🎓",
    },
    {
      name: "Register Student",
      path: "/register-student",
      icon: "➕",
    },
    {
      name: "Take Attendance",
      path: "/take-attendance",
      icon: "📷",
    },
    {
      name: "Attendance Records",
      path: "/attendance",
      icon: "📅",
    },
    {
      name: "AI Reports",
      path: "/ai-reports",
      icon: "🤖",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen bg-blue-900 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-blue-800">

        <h1 className="text-xl font-bold">
          AI Attendance
        </h1>

        <p className="text-blue-300 text-sm mt-1">
          Admin Panel
        </p>

      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg mb-2 transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-blue-800"
              }`
            }
          >

            <span>
              {item.icon}
            </span>

            <span>
              {item.name}
            </span>

          </NavLink>

        ))}

      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-800">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition"
        >
          🚪
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;