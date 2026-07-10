import { useSelector } from 'react-redux'
import { useQuery } from '@tanstack/react-query'
import type { RootState } from '../store/store'

interface WorldStats {
  cases: number
  deaths: number
  recovered: number
  active: number
}

async function getWorldStats(): Promise<WorldStats> {
  const res = await fetch('https://disease.sh/v3/covid-19/all')
  if (!res.ok) throw new Error('fetch failed')
  return res.json() as Promise<WorldStats>
}

function Dashboard() {
  const contacts = useSelector((state: RootState) => state.contacts.list)
  const activeContacts = contacts.filter(c => c.status === 'active').length

  const { data: world, isLoading, isError } = useQuery({
    queryKey: ['world-stats'],
    queryFn: getWorldStats,
    staleTime: 1000 * 60 * 5,
  })

  return (
    <div>
      <h1 className = "text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      {}
      <section className = "mb-8">
        <h2 className = "text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Contacts</h2>
        <div className = "grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className = "bg-white rounded-xl border border-gray-200 p-5">
            <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Total</p>
            <p className = "text-3xl font-bold text-gray-800">{contacts.length}</p>
          </div>
          <div className = "bg-white rounded-xl border border-gray-200 p-5">
            <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Active</p>
            <p className = "text-3xl font-bold text-green-600">{activeContacts}</p>
          </div>
          <div className = "bg-white rounded-xl border border-gray-200 p-5">
            <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Inactive</p>
            <p className = "text-3xl font-bold text-red-500">{contacts.length - activeContacts}</p>
          </div>
        </div>
      </section>

      {}
      <section>
        <h2 className = "text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">COVID-19 Worldwide</h2>
        {isLoading ? (
          <p className = "text-sm text-gray-400">Loading stats...</p>
        ) : isError ? (
          <p className = "text-sm text-red-400">Could not load COVID data.</p>
        ) : world ? (
          <div className = "grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className = "bg-white rounded-xl border border-gray-200 p-5">
              <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Total Cases</p>
              <p className = "text-2xl font-bold text-blue-600">{world.cases.toLocaleString()}</p>
            </div>
            <div className = "bg-white rounded-xl border border-gray-200 p-5">
              <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Deaths</p>
              <p className = "text-2xl font-bold text-red-500">{world.deaths.toLocaleString()}</p>
            </div>
            <div className = "bg-white rounded-xl border border-gray-200 p-5">
              <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Recovered</p>
              <p className = "text-2xl font-bold text-green-600">{world.recovered.toLocaleString()}</p>
            </div>
            <div className = "bg-white rounded-xl border border-gray-200 p-5">
              <p className = "text-xs text-gray-400 mb-1 uppercase tracking-wide">Active</p>
              <p className = "text-2xl font-bold text-yellow-500">{world.active.toLocaleString()}</p>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  )
}

export default Dashboard
