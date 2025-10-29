import { NavLink } from "react-router-dom";
import { LayoutDashboard, Calendar, Users, BookOpen, GraduationCap, Building, Settings } from "lucide-react";

const Sidebar = () => {
  const navItems = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/timetable", icon: Calendar, label: "Timetable" },
    { to: "/classes", icon: Users, label: "Classes" },
    { to: "/subjects", icon: BookOpen, label: "Subjects" },
    { to: "/teachers", icon: GraduationCap, label: "Teachers" },
    { to: "/rooms", icon: Building, label: "Rooms" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200">
      <div className="h-full flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-primary-600">Timetable Maker</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? "bg-primary-50 text-primary-700 font-medium" : "text-gray-600 hover:bg-gray-50"}`}>
              <item.icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
