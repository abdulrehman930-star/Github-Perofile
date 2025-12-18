import { configureStore } from "@reduxjs/toolkit";
import githubReducer from "./githubSlice";
import { githubApi } from "./githubApi";

export const store = configureStore({
  reducer: {
    github: githubReducer,
    [githubApi.reducerPath]: githubApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(githubApi.middleware),
});
