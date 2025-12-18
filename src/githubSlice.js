import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchGithubUser = createAsyncThunk(
  "github/fetchUser",
  async (username) => {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error("User not found");
    return res.json();
  }
);

const githubSlice = createSlice({
  name: "github",
  initialState: {
    users: [], // array to store multiple profiles
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGithubUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGithubUser.fulfilled, (state, action) => {
        state.loading = false;
        // avoid duplicates
        const exists = state.users.find(u => u.login === action.payload.login);
        if (!exists) state.users.push(action.payload);
      })
      .addCase(fetchGithubUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default githubSlice.reducer;
