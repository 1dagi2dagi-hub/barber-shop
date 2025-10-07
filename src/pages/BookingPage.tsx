import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Typography,
  Button,
  Box,
  Paper,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardActionArea,
  CircularProgress,
  Alert,
  Snackbar,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import CloseIcon from '@mui/icons-material/Close';

// ✅ Stripe configuration
const stripePromise = loadStripe('your_publishable_key_here');

// ✅ Payment Form Component
interface PaymentFormProps {
  onSuccess: () => void;
  onBack: () => void;
  totalAmount: number;
}

const PaymentForm: React.FC<PaymentFormProps> = ({
  onSuccess,
  onBack,
  totalAmount
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    if (paymentMethod === 'card' && stripe && elements) {
      try {
        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
          setError('Card information is missing.');
          setLoading(false);
          return;
        }

        const { error: stripeError } = await stripe.createPaymentMethod({
          type: 'card',
          card: cardElement
        });

        if (stripeError) {
          setError(stripeError.message || 'Payment failed');
          setLoading(false);
          return;
        }

        console.log('✅ Payment successful!');
        onSuccess();
      } catch (err) {
        console.error(err);
        setError('An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    } else {
      onSuccess(); // For cash payments
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <FormControl component="fieldset" sx={{ mb: 3 }}>
        <FormLabel>Select Payment Method</FormLabel>
        <RadioGroup
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value as 'cash' | 'card')}
        >
          <FormControlLabel
            value="cash"
            control={<Radio />}
            label="Pay with Cash"
          />
          <FormControlLabel
            value="card"
            control={<Radio />}
            label="Pay with Card"
          />
        </RadioGroup>
      </FormControl>

      {paymentMethod === 'card' && (
        <Box sx={{ mb: 3, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4'
                  }
                },
                invalid: {
                  color: '#9e2146'
                }
              }
            }}
          />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
        <Button onClick={onBack} disabled={loading}>
          Back
        </Button>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={loading || (paymentMethod === 'card' && !stripe)}
        >
          {loading ? <CircularProgress size={24} /> : `Pay ${totalAmount} ETB`}
        </Button>
      </Box>
    </Box>
  );
};

// ✅ Booking Page Component
const BookingPage: React.FC = () => {
  const { t } = useTranslation();

  const [activeStep, setActiveStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedBarber, setSelectedBarber] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);

  const services = [
    { id: 'haircut', name: t('Haircut'), price: 200, duration: 30 },
    { id: 'shave', name: t('Shave'), price: 150, duration: 20 },
    { id: 'facial', name: t('Facial'), price: 300, duration: 45 },
    { id: 'styling', name: t('Styling'), price: 250, duration: 40 }
  ];

  const barbers = [
    { id: 'barber1', name: 'Abebe Kebede', speciality: 'Classic Cuts' },
    { id: 'barber2', name: 'Tigist Haile', speciality: 'Modern Styles' },
    { id: 'barber3', name: 'Dawit Tadesse', speciality: 'Beard Grooming' }
  ];

  const timeSlots = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00'
  ];

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleNext = () => {
    const stepComplete =
      (activeStep === 0 && selectedServices.length > 0) ||
      (activeStep === 1 && selectedBarber) ||
      (activeStep === 2 && selectedDate) ||
      (activeStep === 3 && selectedTime);

    if (!stepComplete) {
      const messages: Record<number, string> = {
        0: 'Please select at least one service',
        1: 'Please select a barber',
        2: 'Please select a date',
        3: 'Please select a time'
      };
      setError(messages[activeStep] || 'Please complete this step');
      return;
    }

    setActiveStep((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleDialogClose = () => {
    setOpenDialog(false);
    setActiveStep(0);
    setSelectedServices([]);
    setSelectedBarber('');
    setSelectedDate(null);
    setSelectedTime('');
  };

  const totalAmount = selectedServices.reduce(
    (sum, id) => sum + (services.find((s) => s.id === id)?.price || 0),
    0
  );

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={2}>
            {services.map((service) => (
              <Grid item xs={12} sm={6} md={3} key={service.id}>
                <Card
                  sx={{
                    border: selectedServices.includes(service.id) ? 2 : 0,
                    borderColor: 'primary.main'
                  }}
                >
                  <CardActionArea onClick={() => handleServiceToggle(service.id)}>
                    <CardContent>
                      <Typography variant="h6">{service.name}</Typography>
                      <Typography>{service.price} ETB</Typography>
                      <Typography variant="body2">
                        {service.duration} min
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        );

      case 1:
        return (
          <FormControl fullWidth>
            <InputLabel>{t('Select Barber')}</InputLabel>
            <Select
              value={selectedBarber}
              label={t('Select Barber')}
              onChange={(e) => setSelectedBarber(e.target.value)}
            >
              {barbers.map((barber) => (
                <MenuItem key={barber.id} value={barber.id}>
                  {barber.name} – {barber.speciality}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );

      case 2:
        return (
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label={t('Select Date')}
              value={selectedDate}
              onChange={(newValue) => setSelectedDate(newValue)}
              disablePast
            />
          </LocalizationProvider>
        );

      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Select Time Slot
            </Typography>
            <Grid container spacing={2}>
              {timeSlots.map((time) => (
                <Grid item xs={6} sm={4} md={3} key={time}>
                  <Button
                    variant={selectedTime === time ? 'contained' : 'outlined'}
                    fullWidth
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                </Grid>
              ))}
            </Grid>
            <Box sx={{ mt: 3 }}>
              <Button variant="contained" onClick={handleNext} fullWidth>
                Continue to Payment
              </Button>
            </Box>
          </Box>
        );

      case 4:
        const bookingInfo = {
          services: selectedServices
            .map((id) => services.find((s) => s.id === id)?.name)
            .join(', '),
          barber: barbers.find((b) => b.id === selectedBarber)?.name,
          date: selectedDate?.toLocaleDateString(),
          time: selectedTime,
          totalAmount
        };

        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Payment Information
            </Typography>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="subtitle1" gutterBottom>
                Order Summary
              </Typography>
              <Typography>
                <strong>Services:</strong> {bookingInfo.services}
              </Typography>
              <Typography>
                <strong>Barber:</strong> {bookingInfo.barber}
              </Typography>
              <Typography>
                <strong>Date:</strong> {bookingInfo.date}
              </Typography>
              <Typography>
                <strong>Time:</strong> {bookingInfo.time}
              </Typography>
              <Typography variant="h6" sx={{ mt: 2 }}>
                <strong>Total: {bookingInfo.totalAmount} ETB</strong>
              </Typography>

              <Elements stripe={stripePromise}>
                <PaymentForm
                  onSuccess={() => {
                    setBookingDetails(bookingInfo);
                    setOpenDialog(true);
                  }}
                  onBack={handleBack}
                  totalAmount={totalAmount}
                />
              </Elements>
            </Paper>
          </Box>
        );

      default:
        return 'Unknown step';
    }
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setError('')}
          severity="error"
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>

      {getStepContent(activeStep)}

      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Booking Confirmed!</Typography>
            <IconButton onClick={handleDialogClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {bookingDetails && (
            <Box>
              <Typography variant="h6" color="primary" gutterBottom>
                Thank you for your booking!
              </Typography>
              <Typography paragraph>
                Your appointment is confirmed for {bookingDetails.date} at{' '}
                {bookingDetails.time}.
              </Typography>
              <Typography paragraph>
                <strong>Services:</strong> {bookingDetails.services}
              </Typography>
              <Typography paragraph>
                <strong>Barber:</strong> {bookingDetails.barber}
              </Typography>
              <Typography paragraph>
                <strong>Total:</strong> {bookingDetails.totalAmount} ETB
              </Typography>
              <Typography>We’ve sent a confirmation to your email.</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} variant="contained" fullWidth>
            Done
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BookingPage;
