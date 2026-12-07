import { NavLink, Outlet } from "react-router-dom";
import { navItems } from "../config/nav";
import ThemeSwitcher from "../components/ThemeSwitcher";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-default-50 text-foreground">
      <aside className="w-60 shrink-0 border-r border-default-200 bg-content1 p-4">
        <div className="mb-6 px-2 text-lg font-semibold">Meridian</div>
        <nav className="flex flex-col gap-1">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-medium px-3 py-2 text-small ${isActive ? "bg-secondary-50 font-medium text-primary" : "text-default-600 hover:bg-default-100"}`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-end border-b border-default-200 bg-content1 px-6">
          <span className="text-small text-default-500">
            Signed in as Demo User
          </span>
          <ThemeSwitcher />
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
