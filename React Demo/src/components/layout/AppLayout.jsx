import { NavLink, Outlet } from 'react-router-dom'

function TopLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'rounded-xl px-3 py-2 text-sm font-semibold transition',
          isActive ? 'bg-white/10 text-white' : 'text-slate-200 hover:bg-white/5 hover:text-white',
        ].join(' ')
      }
    >
      {children}
    </NavLink>
  )
}

export function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="flex items-center justify-between gap-4 px-6 py-3 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-2xl bg-sky-500/10 text-sky-600 ring-1 ring-sky-400/40">
              C
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">Customer CRUD</div>
              <div className="text-xs text-slate-500">React + Vite + Tailwind + Axios</div>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <TopLink to="/">Welcome</TopLink>
            <TopLink to="/customers">View</TopLink>
            <TopLink to="/customers/add">Add</TopLink>
            <TopLink to="/customers/search">Search</TopLink>
            <TopLink to="/customers/update">Update</TopLink>
            <TopLink to="/customers/delete">Delete</TopLink>
          </nav>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

