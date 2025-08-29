import axiosInstance from '@/services/axiosInstance';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface EmployeeDetail {
  Index: number;
  Status: string;
  status1: number;
  EmployeeCode: string;
  UserName: string;
  // add other fields as per API response
}

interface PositionGradeWiseCount {
  Location: string;
  Grade: string;
  TotalEligibleEmployee: number;
  Approved: number;
  Initiated: number;
  // add other fields as per API response
}

interface DashboardResponse {
  statusCode: number;
  message: string;
  data: {
    employeeDetilsWithStatus: EmployeeDetail[];
    gradeWiseCounts: any[]; // refine typing if you have structure
    locationWiseCounts: any[];
    positionGradeWiseCount: PositionGradeWiseCount[];
  };
  dataLength: number;
  totalRecords: number;
  error: boolean;
  errorDetail: null | string;
}

interface DashboardState {
  employeeDetilsWithStatus: EmployeeDetail[];
  gradeWiseCounts: any[];
  locationWiseCounts: any[];
  positionGradeWiseCount: PositionGradeWiseCount[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  employeeDetilsWithStatus: [],
  gradeWiseCounts: [],
  locationWiseCounts: [],
  positionGradeWiseCount: [],
  loading: false,
  error: null,
};

// 🔹 Async thunk
export const fetchDashboardData = createAsyncThunk<DashboardResponse['data'], void, { rejectValue: string }>(
  'dashboard/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get<DashboardResponse>(`/KRADashboard/GetDashboardForKraReport?Unit=All&Status=All`);

      const data = response.data;
      if (data.error) {
        throw new Error(data.errorDetail || 'Unknown error occurred');
      }

      return data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch Dashboard data');
    }
  }
);

// 🔹 Slice
const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    resetDashboard() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.employeeDetilsWithStatus = action.payload.employeeDetilsWithStatus;
        state.gradeWiseCounts = action.payload.gradeWiseCounts;
        state.locationWiseCounts = action.payload.locationWiseCounts;
        state.positionGradeWiseCount = action.payload.positionGradeWiseCount;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
