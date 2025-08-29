import axiosInstance from '@/services/axiosInstance';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface KraStatusResponse {
  statusCode: number;
  message: string;
  data: boolean;
  dataLength: number;
  totalRecords: number;
  error: boolean;
  errorDetail: null | string;
}

interface KraState {
  isSubmitted: boolean | null;
  loading: boolean;
  error: string | null;
}
const initialState: KraState = {
  isSubmitted: false,
  loading: false,
  error: null,
};

export const fetchKraStatus = createAsyncThunk<KraStatusResponse, string, { rejectValue: string }>('kra/fetchStatus', async (empCode, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get<KraStatusResponse>(`/KRAManagement/IsKraSubmitted?empCode=${empCode}`);
    const data = response.data;
    if (data.error) {
      throw new Error(data.errorDetail || 'Unknown error occurred');
    }

    return data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch KRA status');
  }
});

const kraSlice = createSlice({
  name: 'kra',
  initialState,
  reducers: {
    resetKraStatus() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchKraStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchKraStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.isSubmitted = action.payload.data; // ✅ boolean (true/false)
      })
      .addCase(fetchKraStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetKraStatus } = kraSlice.actions;
export default kraSlice.reducer;
