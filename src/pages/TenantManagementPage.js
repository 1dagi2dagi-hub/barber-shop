import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Container, Typography, Box, Paper, Grid, Button, TextField, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogActions, DialogContent, DialogTitle, IconButton,
  Chip, CircularProgress, Tabs, Tab, Snackbar, Alert
} from '@mui/material';
import { 
  Add as AddIcon, 
  Edit as EditIcon, 
  Delete as DeleteIcon,
  Refresh as RefreshIcon,
  Search as SearchIcon
} from '@mui/icons-material';
import { getAllTenants, createTenant, updateTenant, deleteTenant } from '../services/tenantService';
import PageTransition from '../components/PageTransition';

const TenantManagementPage = () => {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentTenant, setCurrentTenant] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    subdomain: '',
    email: '',
    phone: '',
    address: '',
    logo: '',
    theme: {
      primaryColor: '#2E3B55',
      secondaryColor: '#FF5722',
      fontFamily: 'Poppins, sans-serif',
      darkMode: false
    },
    subscription: {
      plan: 'trial',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active'
    }
  });

  // Load tenants on component mount
  useEffect(() => {
    fetchTenants();
  }, []);

  // Fetch tenants from API
  const fetchTenants = async () => {
    try {
      setLoading(true);
      const data = await getAllTenants();
      setTenants(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching tenants:', err);
      setError('Failed to load tenants. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Filter tenants based on search query and tab
  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = 
      tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.subdomain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (tabValue === 0) return matchesSearch; // All tenants
    if (tabValue === 1) return matchesSearch && tenant.subscription.status === 'active';
    if (tabValue === 2) return matchesSearch && tenant.subscription.plan === 'trial';
    if (tabValue === 3) return matchesSearch && tenant.subscription.status === 'expired';
    
    return matchesSearch;
  });

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  // Open dialog for creating or editing tenant
  const handleOpenDialog = (tenant = null) => {
    if (tenant) {
      setCurrentTenant(tenant);
      setFormData(tenant);
    } else {
      setCurrentTenant(null);
      setFormData({
        name: '',
        subdomain: '',
        email: '',
        phone: '',
        address: '',
        logo: '',
        theme: {
          primaryColor: '#2E3B55',
          secondaryColor: '#FF5722',
          fontFamily: 'Poppins, sans-serif',
          darkMode: false
        },
        subscription: {
          plan: 'trial',
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'active'
        }
      });
    }
    setOpenDialog(true);
  };

  // Close dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  // Save tenant (create or update)
  const handleSaveTenant = async () => {
    try {
      if (currentTenant) {
        // Update existing tenant
        await updateTenant(currentTenant.id, formData);
        setSnackbar({
          open: true,
          message: 'Tenant updated successfully',
          severity: 'success'
        });
      } else {
        // Create new tenant
        await createTenant(formData);
        setSnackbar({
          open: true,
          message: 'Tenant created successfully',
          severity: 'success'
        });
      }
      
      handleCloseDialog();
      fetchTenants();
    } catch (err) {
      console.error('Error saving tenant:', err);
      setSnackbar({
        open: true,
        message: `Error: ${err.message}`,
        severity: 'error'
      });
    }
  };

  // Delete tenant
  const handleDeleteTenant = async (id) => {
    if (window.confirm('Are you sure you want to delete this tenant? This action cannot be undone.')) {
      try {
        await deleteTenant(id);
        fetchTenants();
        setSnackbar({
          open: true,
          message: 'Tenant deleted successfully',
          severity: 'success'
        });
      } catch (err) {
        console.error('Error deleting tenant:', err);
        setSnackbar({
          open: true,
          message: 'Failed to delete tenant',
          severity: 'error'
        });
      }
    }
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Get subscription status chip
  const getStatusChip = (status) => {
    switch (status) {
      case 'active':
        return <Chip label="Active" color="success" size="small" />;
      case 'expired':
        return <Chip label="Expired" color="error" size="small" />;
      case 'suspended':
        return <Chip label="Suspended" color="warning" size="small" />;
      default:
        return <Chip label={status} size="small" />;
    }
  };

  // Get plan chip
  const getPlanChip = (plan) => {
    switch (plan) {
      case 'trial':
        return <Chip label="Trial" color="info" size="small" />;
      case 'basic':
        return <Chip label="Basic" color="primary" size="small" />;
      case 'premium':
        return <Chip label="Premium" color="secondary" size="small" />;
      case 'enterprise':
        return <Chip label="Enterprise" color="success" size="small" />;
      default:
        return <Chip label={plan} size="small" />;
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
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h4" component="h1" gutterBottom>
                Tenant Management
              </Typography>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={() => handleOpenDialog()}
              >
                Add New Tenant
              </Button>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper sx={{ p: 2, mb: 3 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search tenants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6} textAlign="right">
                  <Button
                    startIcon={<RefreshIcon />}
                    onClick={fetchTenants}
                    disabled={loading}
                  >
                    Refresh
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper sx={{ mb: 3 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                indicatorColor="primary"
                textColor="primary"
                variant="fullWidth"
              >
                <Tab label="All Tenants" />
                <Tab label="Active" />
                <Tab label="Trial" />
                <Tab label="Expired" />
              </Tabs>
            </Paper>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
              {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" p={4}>
                  <CircularProgress />
                </Box>
              ) : error ? (
                <Box p={3} textAlign="center">
                  <Typography color="error">{error}</Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={fetchTenants}
                    sx={{ mt: 2 }}
                  >
                    Try Again
                  </Button>
                </Box>
              ) : filteredTenants.length === 0 ? (
                <Box p={3} textAlign="center">
                  <Typography>No tenants found</Typography>
                </Box>
              ) : (
                <TableContainer sx={{ maxHeight: 440 }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Subdomain</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Plan</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Expiry Date</TableCell>
                        <TableCell align="right">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredTenants.map((tenant) => (
                        <TableRow key={tenant.id} hover>
                          <TableCell>{tenant.name}</TableCell>
                          <TableCell>{tenant.subdomain}</TableCell>
                          <TableCell>{tenant.email}</TableCell>
                          <TableCell>{getPlanChip(tenant.subscription?.plan || 'N/A')}</TableCell>
                          <TableCell>{getStatusChip(tenant.subscription?.status || 'N/A')}</TableCell>
                          <TableCell>
                            {tenant.subscription?.endDate
                              ? new Date(tenant.subscription.endDate).toLocaleDateString()
                              : 'N/A'}
                          </TableCell>
                          <TableCell align="right">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => handleOpenDialog(tenant)}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDeleteTenant(tenant.id)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </motion.div>
        </motion.div>

        {/* Tenant Form Dialog */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>
            {currentTenant ? `Edit Tenant: ${currentTenant.name}` : 'Create New Tenant'}
          </DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Tenant Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  margin="normal"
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
                  margin="normal"
                  required
                  helperText="Must be unique, lowercase, no spaces"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  margin="normal"
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Logo URL"
                  name="logo"
                  value={formData.logo}
                  onChange={handleInputChange}
                  margin="normal"
                  helperText="Enter a valid image URL"
                />
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Theme Settings
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Primary Color"
                  name="theme.primaryColor"
                  value={formData.theme.primaryColor}
                  onChange={handleInputChange}
                  margin="normal"
                  type="color"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Secondary Color"
                  name="theme.secondaryColor"
                  value={formData.theme.secondaryColor}
                  onChange={handleInputChange}
                  margin="normal"
                  type="color"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Font Family"
                  name="theme.fontFamily"
                  value={formData.theme.fontFamily}
                  onChange={handleInputChange}
                  margin="normal"
                />
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Subscription Details
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Plan"
                  name="subscription.plan"
                  value={formData.subscription.plan}
                  onChange={handleInputChange}
                  margin="normal"
                  SelectProps={{
                    native: true
                  }}
                >
                  <option value="trial">Trial</option>
                  <option value="basic">Basic</option>
                  <option value="premium">Premium</option>
                  <option value="enterprise">Enterprise</option>
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Status"
                  name="subscription.status"
                  value={formData.subscription.status}
                  onChange={handleInputChange}
                  margin="normal"
                  SelectProps={{
                    native: true
                  }}
                >
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                  <option value="suspended">Suspended</option>
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Start Date"
                  name="subscription.startDate"
                  type="date"
                  value={formData.subscription.startDate.split('T')[0]}
                  onChange={handleInputChange}
                  margin="normal"
                  InputLabelProps={{
                    shrink: true
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="End Date"
                  name="subscription.endDate"
                  type="date"
                  value={formData.subscription.endDate.split('T')[0]}
                  onChange={handleInputChange}
                  margin="normal"
                  InputLabelProps={{
                    shrink: true
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button onClick={handleSaveTenant} variant="contained" color="primary">
              {currentTenant ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>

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

export default TenantManagementPage;