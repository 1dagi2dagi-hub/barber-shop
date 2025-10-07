import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Typography, 
  Grid, 
  Paper, 
  Box,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Tabs,
  Tab
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const [tabValue, setTabValue] = useState(0);
  const [startDate, setStartDate] = useState('2023-01-01');
  const [endDate, setEndDate] = useState('2023-12-31');

  // Sample data for charts
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Revenue (ETB)',
        data: [12000, 19000, 15000, 17000, 22000, 24000, 25000, 26000, 23000, 18000, 21000, 20000],
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
      {
        label: 'Expenses (ETB)',
        data: [8000, 9000, 8500, 9200, 9800, 10000, 10500, 10200, 9800, 9500, 9700, 9900],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  const customerData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'New Customers',
        data: [30, 45, 32, 40, 55, 60, 48, 52, 45, 38, 42, 50],
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
      {
        label: 'Returning Customers',
        data: [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
    ],
  };

  const serviceData = {
    labels: [t('haircut'), t('shave'), t('facial'), t('styling')],
    datasets: [
      {
        label: 'Service Popularity',
        data: [45, 25, 15, 15],
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleDateFilter = () => {
    // In a real app, this would fetch data for the selected date range
    console.log('Filtering data between', startDate, 'and', endDate);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {t('dashboard')}
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={4}>
            <TextField
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button 
              variant="contained" 
              onClick={handleDateFilter}
              fullWidth
            >
              Apply Filter
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Total Revenue
              </Typography>
              <Typography variant="h4">
                242,000 ETB
              </Typography>
              <Typography variant="body2" color="success.main">
                +12% from last year
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Total Customers
              </Typography>
              <Typography variant="h4">
                1,250
              </Typography>
              <Typography variant="body2" color="success.main">
                +8% from last year
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Appointments
              </Typography>
              <Typography variant="h4">
                3,450
              </Typography>
              <Typography variant="body2" color="success.main">
                +15% from last year
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="dashboard tabs">
            <Tab label={t('revenueOverview')} />
            <Tab label={t('customerMetrics')} />
            <Tab label={t('popularServices')} />
          </Tabs>
        </Box>
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                {t('revenueOverview')}
              </Typography>
              <Box sx={{ height: 400 }}>
                <Line 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                  }} 
                  data={revenueData} 
                />
              </Box>
            </Paper>
          )}
          {tabValue === 1 && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                {t('customerMetrics')}
              </Typography>
              <Box sx={{ height: 400 }}>
                <Bar 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                  }} 
                  data={customerData} 
                />
              </Box>
            </Paper>
          )}
          {tabValue === 2 && (
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                {t('popularServices')}
              </Typography>
              <Box sx={{ height: 400, display: 'flex', justifyContent: 'center' }}>
                <Box sx={{ width: '50%' }}>
                  <Pie 
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                    }} 
                    data={serviceData} 
                  />
                </Box>
              </Box>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardPage;