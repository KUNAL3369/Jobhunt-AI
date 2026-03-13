import { useAppSelector, useAppDispatch } from '../store'
import { setFilter, setSearchQuery } from '../store/slices/jobsSlice'
import JobCard from './JobCard'
import type { JobStatus } from '../types'

const FILTERS: { label: string; value: JobStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'Applied', value: 'applied' },
  { label: 'Saved', value: 'saved' },
  { label: 'Interviewing', value: 'interviewing' },
  { label: 'Rejected', value: 'rejected' },
]

function JobsTable() {
  const dispatch = useAppDispatch()
  const { items, filter, searchQuery } = useAppSelector(
    (state) => state.jobs
  )

  // Filter + Search logic
  const filtered = items
    .filter((job) => filter === 'all' || job.status === filter)
    .filter((job) => {
      if (!searchQuery) return true
      const q = searchQuery.toLowerCase()
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q))
      )
    })
    .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0))

  return (
    <div className="w-full">

      {/* Controls Row */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">

        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search jobs, companies, skills..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            className="
              w-full bg-gray-900 border border-gray-800
              rounded-lg pl-9 pr-4 py-2.5
              text-sm text-gray-300 placeholder-gray-600
              font-mono outline-none
              focus:border-emerald-500/40
              transition-colors duration-150
            "
          />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => {
            const count =
              f.value === 'all'
                ? items.length
                : items.filter((j) => j.status === f.value).length

            return (
              <button
                key={f.value}
                onClick={() => dispatch(setFilter(f.value))}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-mono
                  border transition-all duration-150
                  ${filter === f.value
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-gray-900 border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-400'
                  }
                `}
              >
                {f.label}
                <span className="ml-1.5 opacity-60">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs font-mono text-gray-600 mb-3">
        Showing{' '}
        <span className="text-emerald-400">{filtered.length}</span>{' '}
        of {items.length} jobs
        {searchQuery && (
          <span className="ml-2 text-gray-500">
            for "{searchQuery}"
          </span>
        )}
      </p>

      {/* Job Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 opacity-30">🔍</div>
          <p className="text-gray-500 font-semibold">
            No jobs match your filters
          </p>
          <p className="text-gray-600 font-mono text-xs mt-2">
            Try changing the filter or search query
          </p>
        </div>
      )}
    </div>
  )
}

export default JobsTable