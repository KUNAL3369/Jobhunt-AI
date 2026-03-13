export interface Job {
  id: string
  title: string
  company: string
  location: string
  experience: string
  salary: string
  url: string
  skills: string[]
  status: JobStatus
  matchScore?: number
  postedAt?: string
  appliedAt?: string
}

export type JobStatus =
  | 'new'
  | 'saved'
  | 'applied'
  | 'interviewing'
  | 'rejected'
  | 'offer'

export interface SearchConfig {
  jobTitle: string
  location: string
  experience: string
  skills: string[]
  source: 'naukri' | 'linkedin' | 'internshala' | 'all'
}

export interface AgentStep {
  index: number
  message: string
  status: 'running' | 'done' | 'error'
}

export interface AgentRun {
  status: 'idle' | 'running' | 'completed' | 'failed'
  steps: AgentStep[]
  totalJobs: number
}

export interface AgentState {
  run: AgentRun
  config: SearchConfig
}

export interface JobsState {
  items: Job[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  filter: JobStatus | 'all'
  searchQuery: string
}

export interface RawJobResult {
  title: string
  company: string
  experience: string
  salary: string
  url: string
}

export interface TinyFishResponse {
  run_id: string
  status: 'COMPLETED' | 'FAILED'
  num_of_steps: number
  result: {
    result: RawJobResult[]
  }
  error: string | null
}

export interface ATSAnalysis {
  matchScore: number
  matchedKeywords: string[]
  missingKeywords: string[]
  suggestions: string[]
  tailoredBullets: string[]
  coverLetterDraft: string
}

    