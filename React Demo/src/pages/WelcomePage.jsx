import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function WelcomePage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/10 via-white/5 to-emerald-500/10 p-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-300">
            Welcome
          </div>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Customer CRUD Operations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Modern React frontend using Vite + TailwindCSS + Axios. Backend base URL is{' '}
            <span className="rounded-lg bg-white/10 px-2 py-1 font-mono text-xs text-slate-100">
              http://localhost:8080/Customer
            </span>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to="/customers/add">
              <Button>Add Customer</Button>
            </Link>
            <Link to="/customers/update">
              <Button variant="subtle">Update Customer</Button>
            </Link>
            <Link to="/customers/delete">
              <Button variant="ghost">Delete Customer</Button>
            </Link>
          </div>
        </div>
      </div>

      <Card
        title="Operations"
        subtitle="Each operation is a separate page."
      >
        <div className="grid gap-2">
          <Link className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 hover:bg-white/10" to="/customers/add">
            Add Customer
          </Link>
          <Link className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 hover:bg-white/10" to="/customers/update">
            Update Customer
          </Link>
          <Link className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 hover:bg-white/10" to="/customers/delete">
            Delete Customer
          </Link>
        </div>
      </Card>
    </div>
  )
}

