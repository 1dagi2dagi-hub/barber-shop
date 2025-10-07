import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Container, Typography, Box, Paper, Grid, Button, 
  CircularProgress, Alert, Snackbar, Divider, Chip,
  Card, CardContent, CardActions, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from '@mui/material';
import { useTenant } from '../context/TenantContext';
import { 
  getSubscriptionPlans, 
  getSubscriptionInvoices,
  getSubscriptionUsage,
  changePlan,
  cancelSubscription,
  SUBSCRIPTION_PLANS,
  SUBSCRIPTION_STATUS,
  isSubscriptionActive
} from '../services/subscriptionService';
import PageTransition from '../components/PageTransition';
import { useNavigate } from 'react-router-dom';

const SubscriptionPage = () => {
  const { currentTenant } = useTenant();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [usage, setUsage] = useState(null);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Load subscription data
  useEffect(() => {
    const fetchSubscriptionData = async () => {
      if (!currentTenant) return;
      
      try {
        setLoading(true);
        
        // Fetch plans, invoices, and usage in parallel
        const [plansData, invoicesData, usageData] = await Promise.all([
          getSubscriptionPlans(),
          getSubscriptionInvoices(currentTenant.id),
          getSubscriptionUsage(currentTenant.id)
        ]);
        
        setPlans(plansData);
        setInvoices(invoicesData);
        setUsage(usageData);
      } catch (err) {
        console.error('Error fetching subscription data:', err);
        setError('Failed to load subscription information. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptionData();
  }, [currentTenant]);

  // Handle plan change
  const handleChangePlan = async (planId) => {
    if (!currentTenant || !currentTenant.subscription) {
      setError('No active subscription found');
      return;
    }
    
    try {
      setProcessing(true);
      
      await changePlan(
        currentTenant.id, 
        currentTenant.subscription.id, 
        planId
      );
      
      setSnackbar({
        open: true,
        message: 'Subscription plan updated successfully',
        severity: 'success'
      });
      
      // In a real app, we would refresh the tenant data here
      
    } catch (err) {
      console.error('Error changing subscription plan:', err);
      setError(err.message || 'Failed to change subscription plan');
      setSnackbar({
        open: true,
        message: `Error: ${err.message || 'Failed to change subscription plan'}`,
        severity: 'error'
      });
    } finally {
      setProcessing(false);
    }
  };

  // Handle subscription cancellation
  const handleCancelSubscription = async (immediate = false) => {
    if (!currentTenant || !currentTenant.subscription) {
      setError('No active subscription found');
      return;
    }
    
    if (!window.confirm(
      immediate 
        ? 'Are you sure you want to cancel your subscription immediately? Your access will end now.'
        : 'Are you sure you want to cancel your subscription? Your access will continue until the end of the billing period.'
    )) {
      return;
    }
    
    try {
      setProcessing(true);
      
      await cancelSubscription(
        currentTenant.id, 
        currentTenant.subscription.id, 
        immediate
      );
      
      setSnackbar({
        open: true,
        message: immediate 
          ? 'Subscription canceled immediately'
          : 'Subscription will be canceled at the end of the billing period',
        severity: 'success'
      });
      
      // In a real app, we would refresh the tenant data here
      
    } catch (err) {
      console.error('Error canceling subscription:', err);
      setError(err.message || 'Failed to cancel subscription');
      setSnackbar({
        open: true,
        message: `Error: ${err.message || 'Failed to cancel subscription'}`,
        severity: 'error'
      });
    } finally {
      setProcessing(false);
    }
  };

  // Navigate to payment page
  const handleNavigateToPayment = () => {
    navigate('/payment');
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Render subscription status
  const renderSubscriptionStatus = () => {
    if (!currentTenant || !currentTenant.subscription) {
      return (
        <Alert severity="info" sx={{ mb: 3 }}>
          You don't have an active subscription. Choose a plan below to get started.
        </Alert>
      );
    }
    
    const { subscription } = currentTenant;
    const active = isSubscriptionActive(subscription);
    
    return (
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Current Subscription</Typography>
          <Chip 
            label={subscription.status.toUpperCase()}
            color={active ? 'success' : 'error'}
            variant="outlined"
          />
        </Box>
        
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2">Plan</Typography>
            <Typography variant="body1">
              {subscription.plan?.name || 'Unknown Plan'}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2">Price</Typography>
            <Typography variant="body1">
              {subscription.plan?.price > 0 
                ? `${subscription.plan.price} ${subscription.plan.currency} / ${subscription.plan.billingCycle}`
                : 'Free'}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2">Started On</Typography>
            <Typography variant="body1">{formatDate(subscription.startDate)}</Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2">
              {subscription.status === SUBSCRIPTION_STATUS.TRIAL ? 'Trial Ends On' : 'Current Period Ends On'}
            </Typography>
            <Typography variant="body1">{formatDate(subscription.endDate)}</Typography>
          </Grid>
        </Grid>
        
        {subscription.cancelAtPeriodEnd && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            Your subscription will be canceled at the end of the current billing period.
          </Alert>
        )}
        
        <Box display="flex" justifyContent="flex-end" mt={2}>
          {active && !subscription.cancelAtPeriodEnd && (
            <Button 
              variant="outlined" 
              color="error" 
              onClick={() => handleCancelSubscription(false)}
              disabled={processing}
              sx={{ mr: 1 }}
            >
              Cancel at Period End
            </Button>
          )}
          {active && (
            <Button 
              variant="contained" 
              color="primary" 
              onClick={handleNavigateToPayment}
              disabled={processing}
            >
              Make Payment
            </Button>
          )}
        </Box>
      </Paper>
    );
  };

  // Render usage metrics
  const renderUsageMetrics = () => {
    if (!usage) return null;
    
    return (
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>Usage</Typography>
        
        <Grid container spacing={2}>
          {Object.entries(usage).map(([key, value]) => (
            <Grid item xs={12} key={key}>
              <Box mb={1}>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" textTransform="capitalize">{key}</Typography>
                  <Typography variant="body2">
                    {value.used} / {value.limit === 'unlimited' ? '∞' : value.limit}
                  </Typography>
                </Box>
                {value.percentage !== null && (
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(value.percentage, 100)} 
                    color={value.percentage > 90 ? 'error' : 'primary'}
                  />
                )}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    );
  };

  // Render subscription plans
  const renderSubscriptionPlans = () => {
    if (plans.length === 0) return null;
    
    const currentPlanId = currentTenant?.subscription?.planId;
    
    return (
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>Available Plans</Typography>
        
        <Grid container spacing={3}>
          {plans.map((plan) => (
            <Grid item xs={12} sm={6} md={4} key={plan.id}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  border: currentPlanId === plan.id ? '2px solid #2196f3' : 'none',
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="div" gutterBottom>
                    {plan.name}
                  </Typography>
                  
                  <Typography variant="h4" color="primary" gutterBottom>
                    {plan.price > 0 ? (
                      <>
                        {plan.price} {plan.currency}
                        <Typography variant="caption" color="text.secondary">
                          /{plan.billingCycle || 'once'}
                        </Typography>
                      </>
                    ) : (
                      'Free'
                    )}
                  </Typography>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box>
                    {plan.features.map((feature, index) => (
                      <Typography 
                        key={index} 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ mb: 1 }}
                      >
                        ✓ {feature}
                      </Typography>
                    ))}
                  </Box>
                </CardContent>
                
                <CardActions>
                  {currentPlanId === plan.id ? (
                    <Button 
                      fullWidth 
                      variant="outlined" 
                      disabled
                    >
                      Current Plan
                    </Button>
                  ) : (
                    <Button 
                      fullWidth 
                      variant="contained" 
                      onClick={() => handleChangePlan(plan.id)}
                      disabled={processing}
                    >
                      {currentTenant?.subscription ? 'Switch Plan' : 'Select Plan'}
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>
    );
  };

  // Render billing history
  const renderBillingHistory = () => {
    if (invoices.length === 0) return null;
    
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>Billing History</Typography>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Period</TableCell>
                <TableCell align="right">Receipt</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{formatDate(invoice.createdAt)}</TableCell>
                  <TableCell>
                    {invoice.amount} {invoice.currency}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={invoice.status.toUpperCase()}
                      color={invoice.status === 'paid' ? 'success' : 'warning'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {formatDate(invoice.periodStart)} - {formatDate(invoice.periodEnd)}
                  </TableCell>
                  <TableCell align="right">
                    {invoice.receiptUrl ? (
                      <Button 
                        size="small" 
                        variant="outlined"
                        href={invoice.receiptUrl}
                        target="_blank"
                      >
                        View
                      </Button>
                    ) : (
                      'N/A'
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    );
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!currentTenant) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <Alert severity="error">
          No tenant information available. Please log in or select a tenant.
        </Alert>
      </Box>
    );
  }

  return (
    <PageTransition>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Subscription Management
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {renderSubscriptionStatus()}
        {renderUsageMetrics()}
        {renderSubscriptionPlans()}
        {renderBillingHistory()}

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageTransition>
  );
};

export default SubscriptionPage;