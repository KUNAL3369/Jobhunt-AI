import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Job, JobsState, JobStatus } from '../../types';

const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'React JS Developer',
    company: 'Capgemini',
    location: 'Delhi NCR',
    experience: '1-2 Yrs',
    salary: '₹50k-60k/mo',
    url: 'https://www.naukri.com/job-listings-react-js-developer-capgemini-delhi-ncr-0-to-2-years-110326016147',
    skills: ['React.js', 'TypeScript', 'JavaScript'],
    status: 'new',
    matchScore: 88,
    postedAt: '2026-03-12',
  },
  {
    id: '2',
    title: 'React Developer',
    company: 'Relinns Technologies',
    location: 'Delhi',
    experience: '0-3 Yrs',
    salary: 'Not disclosed',
    url: 'https://www.naukri.com/job-listings-react-developer-relinns-0-to-3-years-070225505697',
    skills: ['React.js', 'JavaScript', 'CSS3'],
    status: 'applied',
    matchScore: 82,
    postedAt: '2026-03-11',
    appliedAt: '2026-03-12',
  },
  {
    id: '3',
    title: 'React Developer',
    company: 'Prudas Technologies',
    location: 'Noida',
    experience: '1-3 Yrs',
    salary: 'Not disclosed',
    url: 'https://www.naukri.com/job-listings-react-developer-prudas-noida-1-to-3-years-251024501557',
    skills: ['React.js', 'Hooks', 'Tailwind CSS'],
    status: 'saved',
    matchScore: 76,
    postedAt: '2026-03-10',
  },
  {
    id: '4',
    title: 'React.js UI Developer',
    company: 'Appsierra Group',
    location: 'Noida',
    experience: '0-2 Yrs',
    salary: '₹3.5L-6L PA',
    url: '#',
    skills: ['React.js', 'Redux', 'REST APIs'],
    status: 'new',
    matchScore: 91,
    postedAt: '2026-03-12',
  },
  {
    id: '5',
    title: 'Junior Frontend Developer',
    company: 'Dream Steps Technologies',
    location: 'Noida',
    experience: '0-2 Yrs',
    salary: '₹3L-5L PA',
    url: '#',
    skills: ['React.js', 'JavaScript', 'Bootstrap'],
    status: 'interviewing',
    matchScore: 79,
    postedAt: '2026-03-08',
  },
];

const initialState: JobsState = {
  items: MOCK_JOBS,
  status: 'idle',
  error: null,
  filter: 'all',
  searchQuery: '',
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<JobStatus | 'all'>) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    updateJobStatus: (
      state,
      action: PayloadAction<{ id: string; status: JobStatus }>
    ) => {
      const job = state.items.find((j) => j.id === action.payload.id);
      if (job) {
        job.status = action.payload.status;
        if (action.payload.status === 'applied') {
          job.appliedAt = new Date().toISOString();
        }
      }
    },
    setJobs: (state, action: PayloadAction<Job[]>) => {
      state.items = action.payload;
    },
    updateJobScore: (
      state,
      action: PayloadAction<{ id: string; score: number }>
    ) => {
      const job = state.items.find((j) => j.id === action.payload.id);
      if (job) job.matchScore = action.payload.score;
    },
  },
});

export const {
  setFilter,
  setSearchQuery,
  updateJobStatus,
  setJobs,
  updateJobScore,
} = jobsSlice.actions;

export default jobsSlice.reducer;