import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RevenueData {
  date: string;
  amount: number;
  serviceType?: string;
}

interface CustomerMetric {
  date: string;
  newCustomers: number;
  returningCustomers: number;
}

interface DashboardState {
  revenueData: RevenueData[];
  customerMetrics: CustomerMetric[];
  dateRange: {
    startDate: string;
    endDate: string;
  };
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  revenueData: [],
  customerMetrics: [],
  dateRange: {
    startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  },
  loading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    fetchDashboardDataStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchRevenueDataSuccess: (state, action: PayloadAction<RevenueData[]>) => {
      state.revenueData = action.payload;
      state.loading = false;
    },
    fetchCustomerMetricsSuccess: (state, action: PayloadAction<CustomerMetric[]>) => {
      state.customerMetrics = action.payload;
      state.loading = false;
    },
    fetchDashboardDataFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setDateRange: (state, action: PayloadAction<{ startDate: string; endDate: string }>) => {
      state.dateRange = action.payload;
    },
  },
});

export const {
  fetchDashboardDataStart,
  fetchRevenueDataSuccess,
  fetchCustomerMetricsSuccess,
  fetchDashboardDataFailure,
  setDateRange,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;