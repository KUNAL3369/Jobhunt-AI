import type { JobStatus } from '../types'

interface Props {
  status: JobStatus
}

const STATUS_STYLES: Record<JobStatus, string> = {
  new: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  saved: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
  applied: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
  interviewing: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
  rejected: 'bg-red-500/10 border-red-500/30 text-red-400',
  offer: 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300',
}

function StatusBadge({ status }: Props) {
  return (
    <span
      className={`
        text-xs font-mono font-semibold
        px-2 py-1 rounded-full border
        ${STATUS_STYLES[status]}
      `}
    >
      {status.toUpperCase()}
    </span>
  )
}

export default StatusBadge