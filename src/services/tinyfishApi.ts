import type{ TinyFishResponse } from '../types'

const API_KEY = import.meta.env.VITE_TINYFISH_API_KEY as string

export interface SearchParams {
  jobTitle: string
  location: string
  experience: string
  source: string
}

export async function searchJobsWithAgent(
  params: SearchParams
): Promise<TinyFishResponse> {
  const { jobTitle, location, experience, source } = params

  const siteUrl =
    source === 'linkedin'
      ? 'https://www.linkedin.com/jobs'
      : source === 'internshala'
      ? 'https://internshala.com/jobs'
      : 'https://www.naukri.com'

  const goal = `
    Search for "${jobTitle}" jobs in "${location}" 
    with ${experience} years of experience.
    Navigate through 2 pages of results.
    For each job extract:
      - title
      - company
      - experience required
      - salary (if shown, else "Not disclosed")
      - direct job URL
    Return as a JSON array with fields:
    title, company, experience, salary, url
  `

  const response = await fetch(
    'https://agent.tinyfish.ai/v1/automation/run',
    {
      method: 'POST',
      headers: {
        'X-API-Key': API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: siteUrl,
        goal: goal,
      }),
    }
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(
      `TinyFish API error ${response.status}: ${errorText}`
    )
  }

  const data: TinyFishResponse = await response.json()
  return data
}

// ─── Parse raw results into Job array ──────────────
export function parseJobResults(
  raw: TinyFishResponse['result']['result']
) {
  return raw.map((item, index) => ({
    id: `tf_${Date.now()}_${index}`,
    title: item.title || 'Unknown Title',
    company: item.company || 'Unknown Company',
    location: 'Delhi NCR',
    experience: item.experience || 'Not specified',
    salary: item.salary || 'Not disclosed',
    url: item.url || '#',
    skills: [],
    status: 'new' as const,
    matchScore: Math.floor(Math.random() * 35) + 55,
    postedAt: new Date().toISOString(),
  }))
}
