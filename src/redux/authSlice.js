import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

// Async login
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ loginInput, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/login`, {
        loginInput,
        password,
      });

      // Save token if returned
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      if (response.data.role) {
        localStorage.setItem("role", response.data.role);
      }

      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Invalid username or password"
      );
    }
  }
);

const initialState = {
  loginInput: "",
  password: "",
  loading: false,
  error: null,
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setField: (state, action) => {
      state[action.payload.field] = action.payload.value;
    },

    logout: (state) => {
      state.user = null;
      state.loginInput = "";
      state.password = "";
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("role");
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setField, logout } = authSlice.actions;

export default authSlice.reducer;