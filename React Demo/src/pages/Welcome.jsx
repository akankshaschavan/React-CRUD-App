import { Link } from 'react-router-dom'

const cards = [
  {
    to: '/add',
    title: 'Add Customer',
    description: 'Create a new customer record with name, mobile, address and total.',
    color: 'from-sky-500/70 to-cyan-400/70',
  },
  {
    to: '/update',
    title: 'Update Customer',
    description: 'Search and modify existing customer information quickly.',
    color: 'from-amber-500/70 to-orange-400/70',
  },
  {
    to: '/delete',
    title: 'Delete Customer',
    description: 'Safely remove customer records you no longer need.',
    color: 'from-rose-500/70 to-pink-500/70',
  },
  {
    to: '/view',
    title: 'View Customers',
    description: 'Browse all customers in a clean, pageless overview.',
    color: 'from-emerald-500/70 to-teal-400/70',
  },
  {
    to: '/search',
    title: 'Search Customer',
    description: 'Find customers by ID, mobile, name or address.',
    color: 'from-violet-500/70 to-indigo-400/70',
  },
]

function Welcome() {
  return (
    <div className="flex flex-col gap-10">
      <header className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">
          Customer Management
        </p>
        <h1 className="mt-3 text-xl font-bold text-slate-900 md:text-2xl lg:text-3xl">
          Customer Management Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600 md:text-base">
          React + Spring Boot CRUD System
        </p>
      </header>

      <section className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200 md:p-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left shadow-sm shadow-slate-200 transition hover:-translate-y-1.5 hover:border-sky-400/60 hover:bg-white hover:shadow-lg hover:shadow-sky-100 md:p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${card.color} text-sm font-semibold text-white shadow-lg shadow-slate-300`}
                >
                  <span className="opacity-90">
                    {card.title.charAt(0)}
                  </span>
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 md:text-base">
                    {card.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 md:text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between text-xs font-medium text-sky-600">
                <span className="inline-flex items-center gap-1">
                  Open
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="rounded-full bg-slate-900/5 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-500">
                  Action
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Welcome

