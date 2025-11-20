import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navButtonBase =
    "px-3 py-1.5 rounded-full text-sm md:text-base font-medium transition-all duration-200";
  const activeClasses =
    "bg-sky-500 text-white shadow-[0_0_25px_rgba(56,189,248,0.6)]";
  const inactiveClasses =
    "text-slate-200/80 hover:bg-slate-800 hover:text-white";

  const getNavClasses = ({ isActive }) =>
    `${navButtonBase} ${isActive ? activeClasses : inactiveClasses}`;

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-sky-500 to-cyan-300 flex items-center justify-center shadow-lg shadow-sky-500/40">
            <span className="text-sm font-bold text-slate-950">AI</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm md:text-base font-semibold text-slate-50">
              Team AI Workspace
            </span>
            <span className="text-[11px] text-slate-400">
              Upload · Chat · Collaborate
            </span>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex items-center gap-2 md:gap-3 bg-slate-900/70 border border-slate-700/70 rounded-full px-1.5 py-1">
          <NavLink to="/" className={getNavClasses} end>
            Home
          </NavLink>
          <NavLink to="/chat" className={getNavClasses}>
            Team Chat
          </NavLink>
        </nav>

        {/* Right side */}
        {/* <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-slate-400">
            Signed in as
          </span>
          <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-semibold text-sky-300 border border-slate-600">
            ST
          </div>
        </div> */}
      </div>
    </header>
  );
};

export default Navbar;
