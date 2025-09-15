import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userCredentials: { apiKey: "", apiSecret: "" },
  requestToken: "",
  accessToken: "",
  loginUrl: "",
};

const userProfileSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    setUserCredentials: (state, { payload }) => {
      state.userCredentials = payload;
    },
    setAccessToken: (state, { payload }) => {
      state.accessToken = payload;
    },
    setRequestToken: (state, { payload }) => {
      state.requestToken = payload;
    },
    setLoginUrl: (state, { payload }) => {
      state.loginUrl = payload;
    },
  },
});
export const {
  setUserCredentials,
  setAccessToken,
  setRequestToken,
  setLoginUrl,
} = userProfileSlice.actions;
export default userProfileSlice.reducer;
