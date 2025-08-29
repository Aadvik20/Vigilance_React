import axiosInstance from '@/services/axiosInstance';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface KraFormDetail {
  pkkraForm: number;
  keyResultArea: string;
  targetDate: string;
  priority: string;
  weightage: number;
  remarks: string | null;
  status: number;
}

interface PendingKRA {
  pkKraUser: number;
  fkAutoId: number;
  userName: string;
  employeeCode: string;
  session: string;
  status: number;
  userPost: string;
  userDept: string;
  reportingOfficerEmpCode: string;
  reportingPost: string;
  reportingDept: string;
  remarks: string | null;
  reviseState: string | null;
  createdDate: string;
  approvedDate: string | null;
  modifiedDate: string;
  kraFormDetails: KraFormDetail[];
}

interface KraData {
  resultList: PendingKRA[];

  sessionList: [];
}

interface KraResponse {
  statusCode: number;
  message: string;
  data: KraData;
  dataLength: number;
  totalRecords: number;
  error: boolean;
  errorDetail: string | null;
}

interface KraState {
  kraData: KraData | null;
  loading: boolean;
  error: string | null;
}

const initialState: KraState = {
  kraData: {
    resultList: [],
    sessionList: [],
  },
  loading: false,
  error: null,
};

export const fetchCurrentSessionKRA = createAsyncThunk<KraResponse, { empCode: string; session?: string }, { rejectValue: string }>(
  'kra/fetchCurrentSessionKRA',
  async ({ empCode, session }, { rejectWithValue }) => {
    try {
      // Build the URL conditionally
      const url = session ? `/KRAManagement/GetCurrentSessionKRA/${empCode}?Session=${session}` : `/KRAManagement/GetCurrentSessionKRA/${empCode}`;
      const response = await axiosInstance.get<KraResponse>(url);
      const data = response.data;
      if (data.error) {
        throw new Error(data.errorDetail || 'Unknown error occurred');
      }
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch KRA details');
    }
  }
);

const kraHistorySlice = createSlice({
  name: 'kra',
  initialState,
  reducers: {
    resetKRA() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentSessionKRA.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrentSessionKRA.fulfilled, (state, action) => {
        state.loading = false;
        state.kraData = action.payload.data;
      })
      .addCase(fetchCurrentSessionKRA.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetKRA } = kraHistorySlice.actions;
export default kraHistorySlice.reducer;
