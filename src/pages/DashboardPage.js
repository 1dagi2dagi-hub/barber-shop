import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Grid, 
  Paper, 
  Avatar,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Badge,
  Chip
} from '@mui/material';
import { 
  Notifications, 
  CalendarToday, 
  Loyalty, 
  History, 
  MoreVert,
  TrendingUp,
  AccessTime
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

// Motion components
const MotionPaper = motion(Paper);
const MotionBox = motion(Box);
const MotionCard = motion(Card);

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  // Mock data
  const user = {
    name: 'Alex Johnson',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    loyaltyPoints: 450,
    memberSince: 'January 2023',
    tier: 'Gold'
  };

  const upcomingAppointments = [
    {
      id: 1,
      service: 'Classic Haircut',
      barber: 'John Smith',
      date: 'June 15, 2023',
      time: '10:00 AM',
      status: 'confirmed'
    }
  ];

  const pastAppointments = [
    {
      id: 101,
      service: 'Premium Package',
      barber: 'Mike Johnson',
      date: 'May 20, 2023',
      time: '2:30 PM',
      status: 'completed'
    },
    {
      id: 102,
      service: 'Beard Trim',
      barber: 'David Wilson',
      date: 'April 10, 2023',
      time: '11:15 AM',
      status: 'completed'
    }
  ];

  const notifications = [
    {
      id: 1,
      message: 'Your appointment is tomorrow at 10:00 AM',
      time: '1 day ago',
      read: false
    },
    {
      id: 2,
      message: 'You earned 50 loyalty points from your last visit',
      time: '3 days ago',
      read: true
    },
    {
      id: 3,
      message: 'Special discount: 20% off on Premium Package this weekend',
      time: '1 week ago',
      read: true
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  const cardHoverVariants = {
    hover: { 
      y: -10,
      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
      transition: { type: "spring", stiffness: 300 }
    }
  };

  return (
    <PageTransition>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <MotionBox
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Header Section */}
          <motion.div variants={itemVariants}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Typography variant="h4" component="h1">
                Dashboard
              </Typography>
              <IconButton>
                <Badge badgeContent={notifications.filter(n => !n.read).length} color="error">
                  <Notifications />
                </Badge>
              </IconButton>
            </Box>
          </motion.div>

          {/* User Profile Card */}
          <motion.div variants={itemVariants}>
            <MotionPaper
              whileHover={cardHoverVariants.hover}
              sx={{ p: 3, mb: 4 }}
            >
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={2}>
                  <Avatar
                    src={user.avatar}
                    alt={user.name}
                    sx={{ width: 80, height: 80, border: '3px solid', borderColor: 'primary.main' }}
                  />
                </Grid>
                <Grid item xs={12} md={7}>
                  <Typography variant="h5" gutterBottom>
                    Welcome back, {user.name}!
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Member since: {user.memberSince}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    <Chip 
                      label={`${user.tier} Member`} 
                      color="primary" 
                      size="small" 
                      sx={{ mr: 1 }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      <Loyalty fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                      {user.loyaltyPoints} points
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={3} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Chip 
                      label="Book Appointment" 
                      color="primary" 
                      variant="contained"
                      clickable
                      sx={{ fontWeight: 'bold', px: 1 }}
                    />
                  </motion.div>
                </Grid>
              </Grid>
            </MotionPaper>
          </motion.div>

          <Grid container spacing={4}>
            {/* Appointments Section */}
            <Grid item xs={12} md={8}>
              <motion.div variants={itemVariants}>
                <MotionCard
                  whileHover={cardHoverVariants.hover}
                  sx={{ mb: 4, overflow: 'visible' }}
                >
                  <CardHeader
                    title="My Appointments"
                    action={
                      <IconButton>
                        <MoreVert />
                      </IconButton>
                    }
                  />
                  <Divider />
                  <Box sx={{ display: 'flex', borderBottom: 1, borderColor: 'divider' }}>
                    <Box
                      sx={{
                        width: '50%',
                        textAlign: 'center',
                        py: 1.5,
                        cursor: 'pointer',
                        borderBottom: activeTab === 'upcoming' ? 2 : 0,
                        borderColor: 'primary.main',
                        fontWeight: activeTab === 'upcoming' ? 'bold' : 'normal',
                      }}
                      onClick={() => setActiveTab('upcoming')}
                    >
                      <CalendarToday fontSize="small" sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Upcoming
                    </Box>
                    <Box
                      sx={{
                        width: '50%',
                        textAlign: 'center',
                        py: 1.5,
                        cursor: 'pointer',
                        borderBottom: activeTab === 'past' ? 2 : 0,
                        borderColor: 'primary.main',
                        fontWeight: activeTab === 'past' ? 'bold' : 'normal',
                      }}
                      onClick={() => setActiveTab('past')}
                    >
                      <History fontSize="small" sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Past
                    </Box>
                  </Box>
                  <CardContent>
                    <AnimatedAppointmentList 
                      appointments={activeTab === 'upcoming' ? upcomingAppointments : pastAppointments}
                      type={activeTab}
                    />
                  </CardContent>
                </MotionCard>
              </motion.div>
            </Grid>

            {/* Notifications Section */}
            <Grid item xs={12} md={4}>
              <motion.div variants={itemVariants}>
                <MotionCard
                  whileHover={cardHoverVariants.hover}
                  sx={{ mb: 4, overflow: 'visible' }}
                >
                  <CardHeader
                    title="Notifications"
                    action={
                      <IconButton>
                        <MoreVert />
                      </IconButton>
                    }
                  />
                  <Divider />
                  <CardContent sx={{ p: 0 }}>
                    <List sx={{ width: '100%', p: 0 }}>
                      {notifications.map((notification, index) => (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <ListItem
                            alignItems="flex-start"
                            sx={{
                              backgroundColor: notification.read ? 'transparent' : 'rgba(25, 118, 210, 0.08)',
                              '&:hover': {
                                backgroundColor: 'rgba(0, 0, 0, 0.04)',
                              },
                            }}
                          >
                            <ListItemAvatar>
                              <Avatar sx={{ bgcolor: notification.read ? 'grey.400' : 'primary.main' }}>
                                <Notifications />
                              </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                              primary={notification.message}
                              secondary={
                                <React.Fragment>
                                  <AccessTime fontSize="small" sx={{ fontSize: '0.75rem', verticalAlign: 'middle', mr: 0.5 }} />
                                  <Typography
                                    component="span"
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    {notification.time}
                                  </Typography>
                                </React.Fragment>
                              }
                            />
                          </ListItem>
                          {index < notifications.length - 1 && <Divider variant="inset" component="li" />}
                        </motion.div>
                      ))}
                    </List>
                  </CardContent>
                </MotionCard>
              </motion.div>

              {/* Stats Card */}
              <motion.div variants={itemVariants}>
                <MotionCard
                  whileHover={cardHoverVariants.hover}
                  sx={{ overflow: 'visible' }}
                >
                  <CardHeader
                    title="Your Stats"
                    action={
                      <IconButton>
                        <MoreVert />
                      </IconButton>
                    }
                  />
                  <Divider />
                  <CardContent>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Box sx={{ textAlign: 'center', p: 1 }}>
                          <Typography variant="h4" color="primary">
                            8
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Visits
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ textAlign: 'center', p: 1 }}>
                          <Typography variant="h4" color="primary">
                            450
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Loyalty Points
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12}>
                        <Box sx={{ textAlign: 'center', p: 1 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TrendingUp fontSize="small" sx={{ mr: 0.5, color: 'success.main' }} />
                            50 points until next tier
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </MotionCard>
              </motion.div>
            </Grid>
          </Grid>
        </MotionBox>
      </Container>
    </PageTransition>
  );
};

// Animated appointment list component
const AnimatedAppointmentList = ({ appointments, type }) => {
  if (appointments.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1" color="text.secondary">
          No {type} appointments found
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {appointments.map((appointment, index) => (
        <motion.div
          key={appointment.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 2,
              border: '1px solid',
              borderColor: 'divider',
              borderLeft: '4px solid',
              borderLeftColor: appointment.status === 'confirmed' ? 'primary.main' : 'success.main',
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} sm={7}>
                <Typography variant="h6" gutterBottom>
                  {appointment.service}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Barber: {appointment.barber}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={5} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                <Typography variant="body1" gutterBottom>
                  <CalendarToday fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                  {appointment.date}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <AccessTime fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                  {appointment.time}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                  <Chip
                    label={appointment.status === 'confirmed' ? 'Confirmed' : 'Completed'}
                    color={appointment.status === 'confirmed' ? 'primary' : 'success'}
                    size="small"
                  />
                  {type === 'upcoming' && (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Chip
                        label="Reschedule"
                        variant="outlined"
                        size="small"
                        clickable
                      />
                    </motion.div>
                  )}
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>
      ))}
    </Box>
  );
};

export default DashboardPage;