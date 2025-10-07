import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Container, Typography, Box, Paper, Grid, Button, TextField,
  CircularProgress, Alert, Snackbar, Divider, Radio, RadioGroup,
  FormControlLabel, FormControl, FormLabel, Card, CardContent,
  CardMedia, CardActionArea
} from '@mui/material';
import { useTenant } from '../context/TenantContext';
import { 
  getAvailablePaymentMethods, 
  initiateTeleBirrPayment,
  initiateAmolePayment,
  initiateChapaPay,
  initiateBankTransfer,
  PAYMENT_METHODS
} from '../services/paymentService';
import PageTransition from '../components/PageTransition';

const PaymentPage = () => {
  const { currentTenant } = useTenant();
  const [loading, setLoading] = useState(true);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedMethod, setSelectedMethod] = useState('');
  const [amount, setAmount] = useState(1500); // Default amount in ETB
  const [description, setDescription] = useState('Monthly subscription');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Load available payment methods
  useEffect(() => {
    const fetchPaymentMethods = async () => {
      if (!currentTenant) return;
      
      try {
        setLoading(true);
        const methods = await getAvailablePaymentMethods(currentTenant.id);
        setPaymentMethods(methods);
        
        // Set default payment method if available
        if (methods.length > 0 && methods.some(m => m.id === PAYMENT_METHODS.TELEBIRR && m.enabled)) {
          setSelectedMethod(PAYMENT_METHODS.TELEBIRR);
        } else if (methods.length > 0) {
          const enabledMethod = methods.find(m => m.enabled);
          if (enabledMethod) setSelectedMethod(enabledMethod.id);
        }
      } catch (err) {
        console.error('Error fetching payment methods:', err);
        setError('Failed to load payment methods. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentMethods();
  }, [currentTenant]);

  // Handle payment method selection
  const handleMethodChange = (event) => {
    setSelectedMethod(event.target.value);
  };

  // Handle amount change
  const handleAmountChange = (event) => {
    setAmount(parseFloat(event.target.value) || 0);
  };

  // Handle description change
  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);
  };

  // Process payment
  const processPayment = async () => {
    if (!currentTenant) {
      setError('No tenant information available');
      return;
    }

    if (!selectedMethod) {
      setError('Please select a payment method');
      return;
    }

    if (!amount || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    const paymentData = {
      tenantId: currentTenant.id,
      amount,
      currency: 'ETB',
      description,
      callbackUrl: `${window.location.origin}/payment/callback`
    };

    try {
      setProcessing(true);
      setError(null);
      setPaymentResult(null);
      
      let result;
      
      switch (selectedMethod) {
        case PAYMENT_METHODS.TELEBIRR:
          result = await initiateTeleBirrPayment(paymentData);
          break;
        case PAYMENT_METHODS.AMOLE:
          result = await initiateAmolePayment(paymentData);
          break;
        case PAYMENT_METHODS.CHAPA:
          result = await initiateChapaPay(paymentData);
          break;
        case PAYMENT_METHODS.BANK_TRANSFER:
          result = await initiateBankTransfer(paymentData);
          break;
        default:
          throw new Error('Unsupported payment method');
      }
      
      setPaymentResult(result);
      
      if (result.redirectUrl && selectedMethod !== PAYMENT_METHODS.BANK_TRANSFER) {
        // For payment methods that require redirect
        window.location.href = result.redirectUrl;
      }
      
    } catch (err) {
      console.error('Payment processing error:', err);
      setError(err.message || 'Failed to process payment. Please try again.');
      setSnackbar({
        open: true,
        message: `Error: ${err.message || 'Failed to process payment'}`,
        severity: 'error'
      });
    } finally {
      setProcessing(false);
    }
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Render bank transfer details
  const renderBankTransferDetails = () => {
    if (!paymentResult || !paymentResult.bankDetails) return null;
    
    const { bankDetails } = paymentResult;
    
    return (
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Bank Transfer Details
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2">Bank Name</Typography>
              <Typography variant="body1">{bankDetails.bankName}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2">Account Name</Typography>
              <Typography variant="body1">{bankDetails.accountName}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2">Account Number</Typography>
              <Typography variant="body1">{bankDetails.accountNumber}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2">Reference</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                {bankDetails.reference}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Include this reference in your transfer
              </Typography>
            </Grid>
          </Grid>
          
          <Alert severity="info" sx={{ mt: 3 }}>
            Please complete your bank transfer using the details above. Once completed, your payment will be verified and your subscription will be activated.
          </Alert>
        </Box>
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
      <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Payment
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Payment Details
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Amount (ETB)"
                type="number"
                value={amount}
                onChange={handleAmountChange}
                InputProps={{
                  startAdornment: <Box component="span" mr={1}>ETB</Box>,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                value={description}
                onChange={handleDescriptionChange}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Select Payment Method
          </Typography>
          
          {paymentMethods.length === 0 ? (
            <Alert severity="warning">
              No payment methods available at the moment.
            </Alert>
          ) : (
            <FormControl component="fieldset" fullWidth>
              <RadioGroup
                aria-label="payment-method"
                name="payment-method"
                value={selectedMethod}
                onChange={handleMethodChange}
              >
                <Grid container spacing={2}>
                  {paymentMethods.filter(method => method.enabled).map((method) => (
                    <Grid item xs={12} sm={6} key={method.id}>
                      <Card 
                        sx={{ 
                          border: selectedMethod === method.id ? '2px solid #2196f3' : '1px solid #e0e0e0',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: 3
                          }
                        }}
                      >
                        <CardActionArea onClick={() => setSelectedMethod(method.id)}>
                          <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                            <Radio
                              checked={selectedMethod === method.id}
                              value={method.id}
                              name="payment-method-radio"
                              sx={{ mr: 1 }}
                            />
                            {method.icon && (
                              <CardMedia
                                component="img"
                                sx={{ width: 40, height: 40, objectFit: 'contain', mr: 2 }}
                                image={method.icon}
                                alt={method.name}
                              />
                            )}
                            <Box>
                              <Typography variant="subtitle1">{method.name}</Typography>
                              <Typography variant="body2" color="text.secondary">
                                {method.description}
                              </Typography>
                            </Box>
                          </CardContent>
                        </CardActionArea>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </RadioGroup>
            </FormControl>
          )}
        </Paper>

        {/* Bank Transfer Details (shown after payment initiation) */}
        {selectedMethod === PAYMENT_METHODS.BANK_TRANSFER && paymentResult && renderBankTransferDetails()}

        <Box display="flex" justifyContent="flex-end" mt={3}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={processPayment}
            disabled={processing || !selectedMethod || paymentMethods.length === 0}
          >
            {processing ? (
              <>
                <CircularProgress size={24} sx={{ mr: 1 }} color="inherit" />
                Processing...
              </>
            ) : (
              `Pay ETB ${amount.toFixed(2)}`
            )}
          </Button>
        </Box>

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

export default PaymentPage;