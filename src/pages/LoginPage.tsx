import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Typography, 
  Box,
  Paper,
  TextField,
  Button,
  Grid,
  Link,
  Tabs,
  Tab,
  Divider,
  InputAdornment,
  IconButton,
  Alert
} from '@mui/material';
import { Visibility, VisibilityOff, Phone, Email, Lock } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`auth-tabpanel-${index}`}
      aria-labelledby={`auth-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  
  // Login form state
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });
  
  // Register form state
  const [registerForm, setRegisterForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setLoginError(null);
  };

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value
    });
    setLoginError(null);
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegisterForm({
      ...registerForm,
      [e.target.name]: e.target.value
    });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would dispatch a login action to Redux
    // For demo purposes, we'll simulate a successful login
    if (loginForm.email && loginForm.password) {
      // Simulate successful login
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } else {
      setLoginError(t('invalidCredentials'));
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would dispatch a register action to Redux
    // For demo purposes, we'll simulate a successful registration
    if (
      registerForm.name && 
      registerForm.email && 
      registerForm.phone && 
      registerForm.password && 
      registerForm.password === registerForm.confirmPassword
    ) {
      // Simulate successful registration and login
      setTimeout(() => {
        setTabValue(0);
        setLoginForm({
          email: registerForm.email,
          password: registerForm.password
        });
      }, 1000);
    }
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: 'calc(100vh - 64px)',
        p: 2
      }}
    >
      <Paper 
        elevation={3} 
        sx={{ 
          maxWidth: 500, 
          width: '100%',
          overflow: 'hidden',
          borderRadius: 2
        }}
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            variant="fullWidth"
            aria-label="authentication tabs"
          >
            <Tab label={t('login')} />
            <Tab label={t('register')} />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <Typography variant="h5" component="h1" align="center" gutterBottom>
            {t('welcomeBack')}
          </Typography>
          
          {loginError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {loginError}
            </Alert>
          )}
          
          <Box component="form" onSubmit={handleLoginSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label={t('email')}
              name="email"
              autoComplete="email"
              autoFocus
              value={loginForm.email}
              onChange={handleLoginChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label={t('password')}
              type={showPassword ? 'text' : 'password'}
              id="password"
              autoComplete="current-password"
              value={loginForm.password}
              onChange={handleLoginChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleTogglePasswordVisibility}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              {t('login')}
            </Button>
            <Grid container>
              <Grid item xs>
                <Link href="#" variant="body2">
                  {t('forgotPassword')}
                </Link>
              </Grid>
              <Grid item>
                <Link href="#" variant="body2" onClick={(e) => {
                  e.preventDefault();
                  setTabValue(1);
                }}>
                  {t('noAccount')}
                </Link>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Typography variant="h5" component="h1" align="center" gutterBottom>
            {t('createAccount')}
          </Typography>
          
          <Box component="form" onSubmit={handleRegisterSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="name"
              label={t('fullName')}
              name="name"
              autoComplete="name"
              autoFocus
              value={registerForm.name}
              onChange={handleRegisterChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="phone"
              label={t('phone')}
              name="phone"
              autoComplete="tel"
              value={registerForm.phone}
              onChange={handleRegisterChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="register-email"
              label={t('email')}
              name="email"
              autoComplete="email"
              value={registerForm.email}
              onChange={handleRegisterChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label={t('password')}
              type={showPassword ? 'text' : 'password'}
              id="register-password"
              autoComplete="new-password"
              value={registerForm.password}
              onChange={handleRegisterChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleTogglePasswordVisibility}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="confirmPassword"
              label={t('confirmPassword')}
              type={showPassword ? 'text' : 'password'}
              id="confirm-password"
              autoComplete="new-password"
              value={registerForm.confirmPassword}
              onChange={handleRegisterChange}
              error={registerForm.password !== registerForm.confirmPassword && registerForm.confirmPassword !== ''}
              helperText={
                registerForm.password !== registerForm.confirmPassword && registerForm.confirmPassword !== '' 
                  ? t('passwordsDoNotMatch') 
                  : ''
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={registerForm.password !== registerForm.confirmPassword}
            >
              {t('register')}
            </Button>
            <Grid container justifyContent="flex-end">
              <Grid item>
                <Link href="#" variant="body2" onClick={(e) => {
                  e.preventDefault();
                  setTabValue(0);
                }}>
                  {t('alreadyHaveAccount')}
                </Link>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default LoginPage;