import { createSlice } from "@reduxjs/toolkit";

const initialState = {};

const commonPropsSlice = createSlice({
  name: "commonProps",
  initialState,
  reducers: {
    setCommonProps: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { setCommonProps } = commonPropsSlice.actions;
export default commonPropsSlice.reducer;
