import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { useAppSelector } from '../store'
import type { JobStatus } from '../types'

// ─── Custom Tooltip ────────────────────────────────
const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { value: number }[]
  label?: string
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2">
        <p className="text-xs font-mono text-gray-400">{label}</p>
        <p className="text-sm font-bold text-emerald-400">
          {payload[0].value}
          {label?.includes('%') || String(label).length < 5 ? '' : ''}
        </p>
      </div>
    )
  }
  return null
}

// ─── Colors ────────────────────────────────────────
const STATUS_COLORS: Record<JobStatus, string> = {
  new: '#3b82f6',
  saved: '#f59e0b',
  applied: '#10b981',
  interviewing: '#a78bfa',
  rejected: '#f87171',
  offer: '#34d399',
}

const SCORE_COLORS = ['#f87171', '#fb923c', '#fbbf24', '#10b981', '#00e5a0']

function StatsChart() {
  const jobs = useAppSelector((state) => state.jobs.items)

  // ── Chart 1: Status Distribution (Pie) ────────────
  const statusData = (
    ['new', 'saved', 'applied', 'interviewing', 'rejected', 'offer'] as JobStatus[]
  )
    .map((status) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: jobs.filter((j) => j.status === status).length,
      color: STATUS_COLORS[status],
    }))
    .filter((d) => d.value > 0)

  // ── Chart 2: Match Score Distribution (Bar) ───────
  const scoreBuckets = [
    { range: '50-60%', min: 50, max: 60 },
    { range: '60-70%', min: 60, max: 70 },
    { range: '70-80%', min: 70, max: 80 },
    { range: '80-90%', min: 80, max: 90 },
    { range: '90-100%', min: 90, max: 101 },
  ]
  const scoreData = scoreBuckets.map((bucket, i) => ({
    range: bucket.range,
    count: jobs.filter(
      (j) =>
        (j.matchScore ?? 0) >= bucket.min &&
        (j.matchScore ?? 0) < bucket.max
    ).length,
    fill: SCORE_COLORS[i],
  }))

  // ── Chart 3: Top Companies (Bar) ──────────────────
  const companyMap = jobs.reduce<Record<string, number>>((acc, job) => {
  acc[job.company] = (acc[job.company] ?? 0) + 1
  return acc
   }, {})
  const companyData: { company: string; count: number }[] = Object.entries(companyMap)
    .map(([company, count]) => ({ company: company.slice(0, 12), count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  return (
    <div className="space-y-4">

      {/* Row 1 — Quick stat pills */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: 'Avg Match',
            value: jobs.length
              ? `${Math.round(jobs.reduce((s, j) => s + (j.matchScore ?? 0), 0) / jobs.length)}%`
              : '—',
            color: 'text-emerald-400',
          },
          {
            label: 'Top Score',
            value: jobs.length
              ? `${Math.max(...jobs.map((j) => j.matchScore ?? 0))}%`
              : '—',
            color: 'text-blue-400',
          },
          {
            label: 'Entry Level',
            value: jobs.filter(
              (j) =>
                j.experience.startsWith('0') ||
                j.experience.startsWith('1')
            ).length,
            color: 'text-purple-400',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center"
          >
            <div className={`text-xl font-bold font-mono ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-xs text-gray-600 font-mono mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Row 2 — Status Pie Chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-800">
          <p className="font-semibold text-xs text-gray-400 uppercase tracking-widest font-mono">
            Application Status
          </p>
        </div>
        <div className="p-4">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#111827',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  fontFamily: 'monospace',
                  fontSize: '12px',
                }}
              />
              <Legend
                wrapperStyle={{
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  color: '#9ca3af',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3 — Score Distribution Bar Chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-800">
          <p className="font-semibold text-xs text-gray-400 uppercase tracking-widest font-mono">
            ATS Match Score Distribution
          </p>
        </div>
        <div className="p-4">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={scoreData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <XAxis
                dataKey="range"
                tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {scoreData.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 4 — Companies Bar Chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-800">
          <p className="font-semibold text-xs text-gray-400 uppercase tracking-widest font-mono">
            Top Companies
          </p>
        </div>
        <div className="p-4">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart
              data={companyData}
              layout="vertical"
              margin={{ top: 0, right: 20, bottom: 0, left: 10 }}
            >
              <XAxis
                type="number"
                tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                dataKey="company"
                type="category"
                tick={{ fill: '#9ca3af', fontSize: 10, fontFamily: 'monospace' }}
                axisLine={false}
                tickLine={false}
                width={90}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="count" fill="#10b981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  )
}

export default StatsChart