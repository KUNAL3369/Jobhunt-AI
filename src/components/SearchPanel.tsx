import { useAppDispatch, useAppSelector } from '../store'
import { updateConfig } from '../store/slices/agentSlice'

const ALL_SKILLS = [
  'React.js', 'TypeScript', 'JavaScript',
  'Redux', 'Zustand', 'Tailwind CSS',
  'Next.js', 'Node.js', 'REST APIs', 'GraphQL',
]

interface Props {
  onRun: () => void
  isRunning: boolean
}

function SearchPanel({ onRun, isRunning }: Props) {
  const dispatch = useAppDispatch()
  const { config } = useAppSelector((state) => state.agent)
  const agentStatus = useAppSelector((state) => state.agent.run.status)

  const toggleSkill = (skill: string) => {
    const updated = config.skills.includes(skill)
      ? config.skills.filter((s) => s !== skill)
      : [...config.skills, skill]
    dispatch(updateConfig({ skills: updated }))
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">

      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-800 flex items-center gap-3">
        <span className="text-base">⚙️</span>
        <span className="font-semibold text-sm">Agent Configuration</span>
        {agentStatus === 'completed' && (
          <span className="ml-auto text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            ✓ Last run complete
          </span>
        )}
      </div>

      <div className="p-5 space-y-4">

        {/* Job Title + Location */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
              Job Title
            </label>
            <input
              type="text"
              value={config.jobTitle}
              onChange={(e) =>
                dispatch(updateConfig({ jobTitle: e.target.value }))
              }
              placeholder="React Developer"
              className="
                w-full bg-gray-950 border border-gray-800
                rounded-lg px-3 py-2.5 text-sm text-gray-300
                font-mono outline-none placeholder-gray-700
                focus:border-emerald-500/40
                transition-colors duration-150
              "
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
              Location
            </label>
            <input
              type="text"
              value={config.location}
              onChange={(e) =>
                dispatch(updateConfig({ location: e.target.value }))
              }
              placeholder="Delhi NCR"
              className="
                w-full bg-gray-950 border border-gray-800
                rounded-lg px-3 py-2.5 text-sm text-gray-300
                font-mono outline-none placeholder-gray-700
                focus:border-emerald-500/40
                transition-colors duration-150
              "
            />
          </div>
        </div>

        {/* Experience + Source */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
              Experience
            </label>
            <select
              value={config.experience}
              onChange={(e) =>
                dispatch(updateConfig({ experience: e.target.value }))
              }
              className="
                w-full bg-gray-950 border border-gray-800
                rounded-lg px-3 py-2.5 text-sm text-gray-300
                font-mono outline-none cursor-pointer
                focus:border-emerald-500/40
                transition-colors duration-150
              "
            >
              <option value="0-2">0–2 Years (Entry Level)</option>
              <option value="0-3">0–3 Years (Fresher)</option>
              <option value="2-5">2–5 Years (Mid Level)</option>
              <option value="5-10">5–10 Years (Senior)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
              Source
            </label>
            <select
              value={config.source}
              onChange={(e) =>
                dispatch(
                  updateConfig({
                    source: e.target.value as typeof config.source,
                  })
                )
              }
              className="
                w-full bg-gray-950 border border-gray-800
                rounded-lg px-3 py-2.5 text-sm text-gray-300
                font-mono outline-none cursor-pointer
                focus:border-emerald-500/40
                transition-colors duration-150
              "
            >
              <option value="naukri">Naukri.com</option>
              <option value="linkedin">LinkedIn Jobs</option>
              <option value="internshala">Internshala</option>
              <option value="all">All Sources</option>
            </select>
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
            Filter by Skills
          </label>
          <div className="flex flex-wrap gap-2">
            {ALL_SKILLS.map((skill) => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`
                  px-3 py-1.5 rounded-lg text-xs font-mono
                  border transition-all duration-150
                  ${config.skills.includes(skill)
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-gray-950 border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-400'
                  }
                `}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Run Button */}
        <button
          onClick={onRun}
          disabled={isRunning}
          className={`
            w-full py-3 rounded-xl font-bold text-sm
            transition-all duration-200
            flex items-center justify-center gap-2
            ${isRunning
              ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
              : 'bg-emerald-500 hover:bg-emerald-400 text-black hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/20'
            }
          `}
        >
          {isRunning ? (
            <>
              <span className="animate-spin">⟳</span>
              Agent Running...
            </>
          ) : (
            '🚀 Run Job Agent'
          )}
        </button>

      </div>
    </div>
  )
}

export default SearchPanel