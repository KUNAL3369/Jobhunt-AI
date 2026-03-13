import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import jobsReducer from './slices/jobsSlice';
import agentReducer from './slices/agentSlice';

export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
    agent: agentReducer,
  },
});

// Typed hooks — use these everywhere instead of plain useDispatch/useSelector
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> =
  useSelector;