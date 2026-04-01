export default function TopAppBar() {
  return (
    <header className="w-full sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex justify-between items-center h-16 px-6 shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)] border-none">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <span
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg"
          >
            search
          </span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none"
            placeholder="Search..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors duration-200 active:scale-95">
          <span className="material-symbols-outlined">help</span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors duration-200 active:scale-95 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors duration-200 active:scale-95">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right">
            <p className="text-sm font-bold leading-none text-slate-900 dark:text-slate-100">
              Prof. Sarah Mitchell
            </p>
            <p className="text-[10px] text-slate-500 font-medium mt-1">
              Senior Faculty
            </p>
          </div>
          <img
            alt="Teacher Profile"
            className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHi5r-wzbygQzhDhA67WEygIgTmcvndnYLJihFAW4y3jVa-MukF_l68IoRbhEwskoJX7sO9WbGBpTlFuJ6gQedkzTUzjgHh2I2FCa0YwYU1gYwbroMwOXr4-aVXkevr6p1uuXns21A-QNEztN7IVeLMhftJhBf7TWgQ8_h3qOBWn9ILbqoGLcZhYNsGAjzu7lQ0tF8973-_IjnOILaWpsTlkFjdeOt37Io9huj557mO6TiDiglBclZEAOgRl1RpZcpZD-wNWHyheE"
          />
        </div>
      </div>
    </header>
  );
}
