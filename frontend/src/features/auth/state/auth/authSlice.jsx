import { createSlice } from "@reduxjs/toolkit";
import { loginEmployee,currentLoggedEmployee } from "./authAction.jsx";
let authSlice = createSlice({
  name: "auth",
  initialState: {
    employee: null,
    isLoading: false,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.employee = action.payload;
      state.isLoading = false;
    },
    updateEmployeeProfile: (state, action) => {
      state.employee = { ...state.employee, ...action.payload };
    },
    removeEmployee: (state) => {
      state.employee = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })
      .addCase(loginEmployee.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(currentLoggedEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(currentLoggedEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })
      .addCase(currentLoggedEmployee.rejected, (state) => {
        state.isLoading = false;
      });
  },
});
export let { addEmployee, updateEmployeeProfile, removeEmployee } =
  authSlice.actions;
export default authSlice.reducer;
