"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNavBar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/", icon: "dashboard" },
    { name: "Attendance", href: "#", icon: "calendar_today" },
    { name: "Performance", href: "/performance", icon: "insights" },
    { name: "Analytics", href: "/analytics", icon: "analytics" },
    { name: "Assignments", href: "/assignments", icon: "assignment" },
    { name: "Queries", href: "/queries", icon: "question_answer" },
    { name: "Notifications", href: "/notifications", icon: "notifications" },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 overflow-y-auto bg-slate-50 dark:bg-slate-950 flex flex-col gap-2 p-4 border-r border-slate-200 dark:border-slate-800 z-50">
      <div className="flex items-center gap-3 mb-8 px-4">
        <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-white shadow-sm">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            school
          </span>
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-blue-700 dark:text-blue-400 font-headline leading-tight">
            Teacher Hub
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            Smart Campus Admin
          </p>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-3 font-headline text-sm tracking-wide ${
                isActive
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-sm scale-100"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 font-medium scale-100 hover:translate-x-1 duration-200"
              }`}
            >
              <span
                className="material-symbols-outlined text-lg"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
        <button className="w-full bg-gradient-to-br from-primary to-primary-container text-white font-bold py-3 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-sm">add</span>
          New Entry
        </button>
      </div>
    </aside>
  );
}
