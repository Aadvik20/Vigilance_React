import axiosInstance from '@/services/axiosInstance';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface ReportingOfficer {
  userName: string;
  employeeCode: string;
  employeeMasterAutoId: number;
  positionGrade: string;
  deptDfccil: string;
  post: string;
  designation: string;
  emailAddress: string;
}

interface ReporterState {
  officers: ReportingOfficer[];
  loading: boolean;
  error: string | null;
}

interface ReporterResponse {
  statusCode: number;
  message: string;
  data: ReportingOfficer[];
  dataLength: number;
  totalRecords: number;
  error: boolean;
  errorDetail: null | string;
}

const initialState: ReporterState = {
  officers: [],
  loading: false,
  error: null,
};

export const fetchUserReporter = createAsyncThunk<
  ReporterResponse,
  string, // grade is string
  { rejectValue: string }
>('user/fetchReporter', async (grade, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get<ReporterResponse>(`/KRAManagement/GetUserReportingOfficers/${grade}`);
    const data = response.data;
    if (data.error) {
      throw new Error(data.errorDetail || 'Unknown error occurred');
    }

    return data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch reporting officers');
  }
});

const reporterSlice = createSlice({
  name: 'reporter',
  initialState,
  reducers: {
    resetReporters() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserReporter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserReporter.fulfilled, (state, action) => {
        state.loading = false;
        state.officers = action.payload.data; // ✅ array from API
      })
      .addCase(fetchUserReporter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetReporters } = reporterSlice.actions;
export default reporterSlice.reducer;
