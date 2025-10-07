import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Container, Typography, Box, Paper, Grid, Button, TextField,
  Stepper, Step, StepLabel, CircularProgress, Alert, Divider,
  Card, CardContent, CardHeader, List, ListItem, ListItemIcon, ListItemText
} from '@mui/material';
import { 
  Check as CheckIcon,
  Store as StoreIcon,
  Domain as DomainIcon,
  Email as EmailIcon,
  Phone as PhoneIcon
} from '@mui/icons-material';
import { createTrialTenant } from '../services/tenantService';
import PageTransition from '../components/PageTransition';

const TrialSignupPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [createdTenant, setCreatedTenant] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    subdomain: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  // Form validation errors
  const [formErrors, setFormErrors] = useState({});

  // Steps for the signup process
  const steps = ['Business Information', 'Account Setup', 'Confirmation'];

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error for this field when user types
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: null
      });
    }
  };

  // Validate form data
  const validateForm = () => {
    const errors = {};
    
    // Business Information validation
    if (activeStep === 0) {
      if (!formData.name) errors.name = 'Business name is required';
      if (!formData.subdomain) {
        errors.subdomain = 'Subdomain is required';
      } else if (!/^[a-z0-9]+$/.test(formData.subdomain)) {
        errors.subdomain = 'Subdomain must contain only lowercase letters and numbers';
      }
      if (!formData.email) {
        errors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        errors.email = 'Email is invalid';
      }
      if (!formData.phone) errors.phone = 'Phone number is required';
    }
    
    // Account Setup validation
    if (activeStep === 1) {
      if (!formData.password) {
        errors.password = 'Password is required';
      } else if (formData.password.length < 8) {
        errors.password = 'Password must be at least 8 characters';
      }
      
      if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
      
      if (!formData.agreeToTerms) {
        errors.agreeToTerms = 'You must agree to the terms and conditions';
      }
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle next step
  const handleNext = () => {
    if (validateForm()) {
      if (activeStep === steps.length - 1) {
        handleSubmit();
      } else {
        setActiveStep((prevStep) => prevStep + 1);
      }
    }
  };

  // Handle back step
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  // Handle form submission
  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Create tenant data object
      const tenantData = {
        name: formData.name,
        subdomain: formData.subdomain,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        theme: {
          primaryColor: '#2E3B55',
          secondaryColor: '#FF5722',
          fontFamily: 'Poppins, sans-serif',
          darkMode: false
        }
      };
      
      // Call API to create trial tenant
      const newTenant = await createTrialTenant(tenantData);
      
      // Set success state
      setSuccess(true);
      setCreatedTenant(newTenant);
      
      // In a real app, we would also create a user account with the password
      // and associate it with the tenant
      
    } catch (err) {
      console.error('Error creating trial tenant:', err);
      setError(err.message || 'Failed to create trial account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Render business information form
  const renderBusinessInfoForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Business Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          error={!!formErrors.name}
          helperText={formErrors.name}
          required
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Subdomain"
          name="subdomain"
          value={formData.subdomain}
          onChange={handleInputChange}
          error={!!formErrors.subdomain}
          helperText={formErrors.subdomain || 'Your site will be: yourdomain.com/[subdomain]'}
          required
          InputProps={{
            startAdornment: <DomainIcon color="action" sx={{ mr: 1 }} />
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          error={!!formErrors.email}
          helperText={formErrors.email}
          required
          InputProps={{
            startAdornment: <EmailIcon color="action" sx={{ mr: 1 }} />
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          error={!!formErrors.phone}
          helperText={formErrors.phone}
          required
          InputProps={{
            startAdornment: <PhoneIcon color="action" sx={{ mr: 1 }} />
          }}
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Business Address"
          name="address"
          value={formData.address}
          onChange={handleInputChange}
        />
      </Grid>
    </Grid>
  );

  // Render account setup form
  const renderAccountSetupForm = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Alert severity="info" sx={{ mb: 2 }}>
          Create your admin account to manage your business on our platform
        </Alert>
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          error={!!formErrors.password}
          helperText={formErrors.password || 'Minimum 8 characters'}
          required
        />
      </Grid>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          error={!!formErrors.confirmPassword}
          helperText={formErrors.confirmPassword}
          required
        />
      </Grid>
      <Grid item xs={12}>
        <Box display="flex" alignItems="center">
          <input
            type="checkbox"
            id="agreeToTerms"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleInputChange}
          />
          <label htmlFor="agreeToTerms" style={{ marginLeft: '8px' }}>
            I agree to the Terms of Service and Privacy Policy
          </label>
        </Box>
        {formErrors.agreeToTerms && (
          <Typography color="error" variant="caption">
            {formErrors.agreeToTerms}
          </Typography>
        )}
      </Grid>
    </Grid>
  );

  // Render confirmation step
  const renderConfirmation = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Alert severity="info" sx={{ mb: 3 }}>
          Please review your information before creating your trial account
        </Alert>
      </Grid>
      
      <Grid item xs={12}>
        <Card variant="outlined">
          <CardHeader title="Business Information" />
          <CardContent>
            <List dense>
              <ListItem>
                <ListItemIcon>
                  <StoreIcon />
                </ListItemIcon>
                <ListItemText primary="Business Name" secondary={formData.name} />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <DomainIcon />
                </ListItemIcon>
                <ListItemText primary="Subdomain" secondary={formData.subdomain} />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <EmailIcon />
                </ListItemIcon>
                <ListItemText primary="Email" secondary={formData.email} />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <PhoneIcon />
                </ListItemIcon>
                <ListItemText primary="Phone" secondary={formData.phone} />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12}>
        <Box mt={2}>
          <Typography variant="body2" color="textSecondary">
            By clicking "Create Trial Account", you agree to our Terms of Service and Privacy Policy.
            Your 14-day trial will begin immediately.
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );

  // Render success message
  const renderSuccess = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box textAlign="center" py={4}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
        >
          <CheckIcon color="success" sx={{ fontSize: 80, mb: 2 }} />
        </motion.div>
        
        <Typography variant="h4" gutterBottom>
          Your Trial Account is Ready!
        </Typography>
        
        <Typography variant="body1" paragraph>
          Congratulations! Your 14-day free trial has been created successfully.
        </Typography>
        
        <Box my={4}>
          <Alert severity="success" sx={{ mb: 3 }}>
            <Typography variant="body1">
              Your site is now available at:{' '}
              <strong>
                <a href={`https://${createdTenant?.subdomain}.yourdomain.com`} target="_blank" rel="noopener noreferrer">
                  {createdTenant?.subdomain}.yourdomain.com
                </a>
              </strong>
            </Typography>
          </Alert>
        </Box>
        
        <Divider sx={{ my: 3 }} />
        
        <Typography variant="h6" gutterBottom>
          Next Steps:
        </Typography>
        
        <List>
          <ListItem>
            <ListItemIcon>
              <CheckIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Log in to your admin dashboard" />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <CheckIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Customize your site theme and logo" />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <CheckIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Add your services and staff members" />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <CheckIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Set up your business hours" />
          </ListItem>
        </List>
        
        <Box mt={4}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            href={`https://${createdTenant?.subdomain}.yourdomain.com/admin`}
          >
            Go to Admin Dashboard
          </Button>
        </Box>
      </Box>
    </motion.div>
  );

  // Render step content
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return renderBusinessInfoForm();
      case 1:
        return renderAccountSetupForm();
      case 2:
        return renderConfirmation();
      default:
        return 'Unknown step';
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <PageTransition>
      <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Box textAlign="center" mb={6}>
              <Typography variant="h3" component="h1" gutterBottom>
                Start Your 14-Day Free Trial
              </Typography>
              <Typography variant="subtitle1" color="textSecondary">
                No credit card required. Set up your business in minutes.
              </Typography>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper sx={{ p: 4, borderRadius: 2 }}>
              {success ? (
                renderSuccess()
              ) : (
                <>
                  <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                    {steps.map((label) => (
                      <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                      </Step>
                    ))}
                  </Stepper>

                  {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                      {error}
                    </Alert>
                  )}

                  {getStepContent(activeStep)}

                  <Box mt={4} display="flex" justifyContent="space-between">
                    <Button
                      disabled={activeStep === 0 || loading}
                      onClick={handleBack}
                    >
                      Back
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleNext}
                      disabled={loading}
                      endIcon={loading && <CircularProgress size={20} />}
                    >
                      {activeStep === steps.length - 1 ? 'Create Trial Account' : 'Next'}
                    </Button>
                  </Box>
                </>
              )}
            </Paper>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Box mt={4} textAlign="center">
              <Typography variant="body2" color="textSecondary">
                Already have an account? <a href="/login">Log in</a>
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </PageTransition>
  );
};

export default TrialSignupPage;