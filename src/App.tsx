import { useState } from 'react'
import { useAppSelector, useAppDispatch } from './store'
import { startRun, addStep, completeRun } from './store/slices/agentSlice'
import { setJobs } from './store/slices/jobsSlice'
import { searchJobsWithAgent, parseJobResults } from './services/tinyfishApi'
import JobsTable from './components/JobsTable'
import SearchPanel from './components/SearchPanel'
import StatsChart from './components/StatsChart'

const AGENT_STEPS = [
  'Initializing TinyFish autonomous agent...',
  'Navigating to job portal...',
  'Search bar located → entering query...',
  'Applying filters: location, experience...',
  'Page 1 scraping in progress...',
  'Paginating to page 2...',
  'Page 2 scraping in progress...',
  'Parsing job results...',
  'Finalizing job list...',
]

function App() {
  const dispatch = useAppDispatch()
  const jobs = useAppSelector((state) => state.jobs.items)
  const agentRun = useAppSelector((state) => state.agent.run)
  const agentConfig = useAppSelector((state) => state.agent.config)
  const [isRunning, setIsRunning] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const applied = jobs.filter((j) => j.status === 'applied').length
  const saved = jobs.filter((j) => j.status === 'saved').length
  const avgScore = jobs.length
    ? Math.round(
        jobs.reduce((s, j) => s + (j.matchScore ?? 0), 0) / jobs.length
      )
    : 0

  const handleRunAgent = async () => {
    setIsRunning(true)
    setError(null)
    dispatch(startRun())

    // Show animated steps while API runs in background
    const stepPromise = (async () => {
      for (let i = 0; i < AGENT_STEPS.length; i++) {
        await new Promise((r) =>
          setTimeout(r, 400 + Math.random() * 600)
        )
        dispatch(
          addStep({
            index: i,
            message: AGENT_STEPS[i],
            status: i < AGENT_STEPS.length - 1 ? 'running' : 'done',
          })
        )
      }
    })()

    // Real API call runs in parallel
    const apiPromise = searchJobsWithAgent({
      jobTitle: agentConfig.jobTitle,
      location: agentConfig.location,
      experience: agentConfig.experience,
      source: agentConfig.source,
    })

    try {
      // Wait for both — steps animation + API
      const [, apiResult] = await Promise.all([stepPromise, apiPromise])

      if (
        apiResult.status === 'COMPLETED' &&
        apiResult.result?.result?.length > 0
      ) {
        const parsedJobs = parseJobResults(apiResult.result.result)
        dispatch(setJobs(parsedJobs))
        dispatch(completeRun(parsedJobs.length))
      } else {
        setError('Agent completed but no jobs found. Try different search terms.')
        dispatch(completeRun(0))
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setError(`API Error: ${msg}`)
      dispatch(completeRun(0))
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Header */}
      <div className="border-b border-gray-800 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-emerald-400">
              🎯 JobHunt AI
            </h1>
            <p className="text-gray-500 font-mono text-xs mt-0.5">
              Autonomous Job Agent · Delhi NCR
            </p>
          </div>
          <div className="flex gap-6">
            {[
              { label: 'Total', value: jobs.length, color: 'text-white' },
              { label: 'Applied', value: applied, color: 'text-emerald-400' },
              { label: 'Saved', value: saved, color: 'text-yellow-400' },
              { label: 'Avg Score', value: `${avgScore}%`, color: 'text-blue-400' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className={`text-xl font-bold font-mono ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-600 font-mono">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-[300px_1fr_260px] gap-6">

          {/* Col 1 — Search Panel + Log */}
          <div className="space-y-4">
            <SearchPanel onRun={handleRunAgent} isRunning={isRunning} />

            {/* Error message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                <p className="text-red-400 text-xs font-mono">{error}</p>
              </div>
            )}

            {/* Agent Log */}
            {agentRun.steps.length > 0 && (
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">
                    Agent Log
                  </p>
                  {isRunning && (
                    <span className="text-xs font-mono text-emerald-400 animate-pulse">
                      ● LIVE
                    </span>
                  )}
                </div>
                <div className="p-4 space-y-1 max-h-52 overflow-y-auto">
                  {agentRun.steps.map((step) => (
                    <div
                      key={step.index}
                      className="flex gap-3 text-xs font-mono"
                    >
                      <span className="text-gray-700 flex-shrink-0">
                        [{String(step.index).padStart(2, '0')}]
                      </span>
                      <span
                        className={
                          step.status === 'running'
                            ? 'text-emerald-400'
                            : 'text-gray-500'
                        }
                      >
                        {step.message}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Col 2 — Jobs Table */}
          <div>
            <JobsTable />
          </div>

          {/* Col 3 — Charts */}
          <div>
            <StatsChart />
          </div>

        </div>
      </div>

    </div>
  )
}

export default App