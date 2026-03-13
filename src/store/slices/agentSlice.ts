import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AgentState, AgentStep, SearchConfig } from '../../types';

const initialState: AgentState = {
  run: {
    status: 'idle',
    steps: [],
    totalJobs: 0,
  },
  config: {
    jobTitle: 'React Developer',
    location: 'Delhi NCR',
    experience: '0-2',
    skills: ['React.js', 'TypeScript'],
    source: 'naukri',
  },
};

const agentSlice = createSlice({
  name: 'agent',
  initialState,
  reducers: {
    updateConfig: (
      state,
      action: PayloadAction<Partial<SearchConfig>>
    ) => {
      state.config = { ...state.config, ...action.payload };
    },
    startRun: (state) => {
      state.run = {
        status: 'running',
        steps: [],
        totalJobs: 0,
      };
    },
    addStep: (state, action: PayloadAction<AgentStep>) => {
      state.run.steps.push(action.payload);
    },
    completeRun: (state, action: PayloadAction<number>) => {
      state.run.status = 'completed';
      state.run.totalJobs = action.payload;
    },
    resetRun: (state) => {
      state.run = initialState.run;
    },
  },
});

export const {
  updateConfig,
  startRun,
  addStep,
  completeRun,
  resetRun,
} = agentSlice.actions;

export default agentSlice.reducer;