import type{ Job, JobStatus } from '../types'
import { useAppDispatch } from '../store'
import { updateJobStatus } from '../store/slices/jobsSlice'
import StatusBadge from './StatusBadge'

interface Props {
  job: Job
}

const STATUS_OPTIONS: JobStatus[] = [
  'new', 'saved', 'applied', 'interviewing', 'rejected', 'offer'
]

const getScoreColor = (score: number): string => {
  if (score >= 85) return 'text-emerald-400'
  if (score >= 70) return 'text-yellow-400'
  if (score >= 55) return 'text-orange-400'
  return 'text-red-400'
}

function JobCard({ job }: Props) {
  const dispatch = useAppDispatch()

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(updateJobStatus({
      id: job.id,
      status: e.target.value as JobStatus
    }))
  }

  return (
    <div className="
      flex items-center justify-between
      bg-gray-900 border border-gray-800
      rounded-xl px-5 py-4
      hover:border-gray-700
      transition-colors duration-150
    ">
      {/* Left — Job Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-white truncate">
          {job.title}
        </p>
        <p className="text-xs text-gray-400 font-mono mt-0.5">
          🏢 {job.company} · 📍 {job.location}
        </p>
        <p className="text-xs text-gray-500 font-mono mt-0.5">
          ⏱ {job.experience}
          {job.salary !== 'Not disclosed' && (
            <span className="ml-3 text-emerald-400">
              💰 {job.salary}
            </span>
          )}
        </p>
      </div>

      {/* Right — Score + Status + Action */}
      <div className="flex items-center gap-4 ml-4 flex-shrink-0">

        {/* Match Score */}
        <div className="text-center">
          <div className={`text-lg font-bold font-mono ${getScoreColor(job.matchScore ?? 0)}`}>
            {job.matchScore ?? '—'}%
          </div>
          <div className="text-xs text-gray-600 font-mono">match</div>
        </div>

        {/* Status Badge */}
        <StatusBadge status={job.status} />

        {/* Status Dropdown */}
        <select
          value={job.status}
          onChange={handleStatusChange}
          className="
            bg-gray-800 border border-gray-700
            text-gray-300 text-xs font-mono
            rounded-lg px-2 py-1.5
            outline-none cursor-pointer
            hover:border-gray-600
          "
        >
          {STATUS_OPTIONS.map(s => (
            <option key={s} value={s}>
              {s.toUpperCase()}
            </option>
          ))}
        </select>

        {/* Apply Link */}
        <a
          href={job.url}
          target="_blank"
          rel="noreferrer"
          className={`
            text-xs font-mono px-3 py-1.5 rounded-lg
            border transition-colors duration-150
            ${job.url === '#'
              ? 'border-gray-700 text-gray-600 pointer-events-none'
              : 'border-gray-700 text-gray-400 hover:border-emerald-500/50 hover:text-emerald-400'
            }
          `}
        >
          Apply ↗
        </a>
      </div>
    </div>
  )
}

export default JobCard