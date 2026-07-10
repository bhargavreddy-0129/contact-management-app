import { useQuery } from '@tanstack/react-query'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface HistoricalAll {
  cases: Record<string, number>
  deaths: Record<string, number>
  recovered: Record<string, number>
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

async function fetchHistoricalData(): Promise<HistoricalAll> {
  const res = await fetch('https://disease.sh/v3/covid-19/historical/all?lastdays = all')
  if (!res.ok) throw new Error('API error')
  return res.json() as Promise<HistoricalAll>
}

function Charts() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['covid-historical'],
    queryFn: fetchHistoricalData,
    staleTime: 10 * 60 * 1000,
  })

  if (isLoading) {
    return (
      <div className = "flex justify-center items-center h-64">
        <p className = "text-gray-400 text-sm">Fetching COVID historical data...</p>
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className = "flex justify-center items-center h-64">
        <p className = "text-red-400 text-sm">Failed to load chart data. Check your connection and try again.</p>
      </div>
    )
  }

  const chartData = Object.keys(data.cases).map(date => ({
    date,
    Cases: data.cases[date],
    Deaths: data.deaths[date],
    Recovered: data.recovered[date],
  }))

  const tickInterval = Math.floor(chartData.length / 8)

  return (
    <div>
      <h1 className = "text-2xl font-bold text-gray-800 mb-2">Charts</h1>
      <p className = "text-sm text-gray-500 mb-6">COVID-19 global case fluctuations over time</p>

      <div className = "bg-white rounded-xl border border-gray-200 p-5">
        <h2 className = "text-base font-semibold text-gray-700 mb-4">Cases / Deaths / Recovered</h2>
        <ResponsiveContainer width = "100%" height = {420}>
          <LineChart data = {chartData} margin = {{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray = "3 3" stroke = "#f3f4f6" />
            <XAxis
              dataKey = "date"
              tick = {{ fontSize: 11, fill: '#9ca3af' }}
              interval = {tickInterval}
              tickFormatter = {val => {
                const [month, , year] = (val as string).split('/')
                return `${MONTHS[Number(month) - 1]} '${year?.slice(-2) ?? ''}`
              }}
            />
            <YAxis
              tick = {{ fontSize: 11, fill: '#9ca3af' }}
              tickFormatter = {val => {
                const n = val as number
                if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)}M`
                if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
                return String(n)
              }}
              width = {55}
            />
            <Tooltip
              formatter = {(value, name) => [Number(value).toLocaleString(), String(name)]}
              labelStyle = {{ fontWeight: 600, marginBottom: 4 }}
            />
            <Legend wrapperStyle = {{ fontSize: 13 }} />
            <Line
              type = "monotone"
              dataKey = "Cases"
              stroke = "#3b82f6"
              strokeWidth = {2}
              dot = {false}
              activeDot = {{ r: 4 }}
            />
            <Line
              type = "monotone"
              dataKey = "Deaths"
              stroke = "#ef4444"
              strokeWidth = {2}
              dot = {false}
              activeDot = {{ r: 4 }}
            />
            <Line
              type = "monotone"
              dataKey = "Recovered"
              stroke = "#22c55e"
              strokeWidth = {2}
              dot = {false}
              activeDot = {{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Charts
