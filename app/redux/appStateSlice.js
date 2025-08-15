import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  apiBaseUrl: null,
  currentFolder: [], // [{ id, name }]
};

const appStateSlice = createSlice({
  name: "appState",
  initialState,
  reducers: {
    setApiBaseUrl(state, action) {
      state.apiBaseUrl = action.payload;
    },
    setCurrentFolder(state, action) {
      state.currentFolder = action.payload;
    },
  },
});

export const { setApiBaseUrl, setCurrentFolder } = appStateSlice.actions;
export default appStateSlice.reducer;
