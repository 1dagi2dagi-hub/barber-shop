import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Grid, 
  Paper, 
  LinearProgress,
  Card,
  CardContent,
  CardMedia,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  Button,
  Chip
} from '@mui/material';
import { 
  Stars, 
  CheckCircle, 
  LocalOffer, 
  Redeem, 
  History,
  EmojiEvents
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

// Motion components
const MotionPaper = motion(Paper);
const MotionBox = motion(Box);
const MotionCard = motion(Card);

const LoyaltyPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  // Mock data
  const user = {
    name: 'Alex Johnson',
    points: 450,
    tier: 'Gold',
    nextTier: 'Platinum',
    pointsToNextTier: 50,
    memberSince: 'January 2023'
  };

  const loyaltyTiers = [
    {
      name: 'Bronze',
      pointsRequired: 0,
      benefits: [
        'Basic appointment booking',
        '5% discount on products',
        'Birthday special offer'
      ],
      color: '#CD7F32'
    },
    {
      name: 'Silver',
      pointsRequired: 200,
      benefits: [
        'Priority booking (24h in advance)',
        '10% discount on products',
        'Free beverage with service',
        'Monthly special offers'
      ],
      color: '#C0C0C0'
    },
    {
      name: 'Gold',
      pointsRequired: 400,
      benefits: [
        'VIP booking (48h in advance)',
        '15% discount on products',
        'Free beverage with service',
        'Quarterly free service upgrade',
        'Exclusive event invitations'
      ],
      color: '#FFD700'
    },
    {
      name: 'Platinum',
      pointsRequired: 500,
      benefits: [
        'Premium booking (72h in advance)',
        '20% discount on all services and products',
        'Complimentary refreshments',
        'Monthly free service upgrade',
        'VIP event invitations',
        'Dedicated barber'
      ],
      color: '#E5E4E2'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'earned',
      points: 50,
      description: 'Premium Haircut',
      date: 'May 15, 2023'
    },
    {
      id: 2,
      type: 'redeemed',
      points: 100,
      description: 'Free Beard Trim',
      date: 'April 28, 2023'
    },
    {
      id: 3,
      type: 'earned',
      points: 75,
      description: 'Product Purchase',
      date: 'April 10, 2023'
    }
  ];

  const availableRewards = [
    {
      id: 1,
      name: 'Free Beard Trim',
      points: 100,
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 2,
      name: 'Premium Product',
      points: 200,
      image: 'https://images.unsplash.com/photo-1581582786694-5a820b339eaa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      id: 3,
      name: 'Deluxe Package',
      points: 350,
      image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    }
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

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

  // Find current tier
  const currentTierIndex = loyaltyTiers.findIndex(tier => tier.name === user.tier);
  const currentTier = loyaltyTiers[currentTierIndex];
  const nextTier = loyaltyTiers[currentTierIndex + 1];
  
  // Calculate progress percentage
  let progressPercentage = 100;
  if (nextTier) {
    const pointsInCurrentTier = user.points - currentTier.pointsRequired;
    const pointsRequiredForNextTier = nextTier.pointsRequired - currentTier.pointsRequired;
    progressPercentage = (pointsInCurrentTier / pointsRequiredForNextTier) * 100;
  }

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
            <Typography variant="h4" component="h1" gutterBottom>
              Loyalty Program
            </Typography>
          </motion.div>

          {/* User Loyalty Status Card */}
          <motion.div variants={itemVariants}>
            <MotionPaper
              whileHover={cardHoverVariants.hover}
              sx={{ p: 3, mb: 4, position: 'relative', overflow: 'hidden' }}
            >
              <Box sx={{ 
                position: 'absolute', 
                top: 0, 
                right: 0, 
                width: 120, 
                height: 120, 
                bgcolor: currentTier.color,
                opacity: 0.2,
                borderRadius: '0 0 0 120px'
              }} />
              
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Stars sx={{ fontSize: 40, color: currentTier.color, mr: 2 }} />
                    <Box>
                      <Typography variant="h5" gutterBottom>
                        {user.tier} Member
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Member since: {user.memberSince}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                  <Typography variant="h4" color="primary">
                    {user.points} points
                  </Typography>
                  
                  {nextTier && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {user.pointsToNextTier} points until {nextTier.name}
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={progressPercentage} 
                        sx={{ 
                          height: 8, 
                          borderRadius: 4,
                          bgcolor: 'grey.200',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: nextTier.color
                          }
                        }} 
                      />
                    </Box>
                  )}
                </Grid>
              </Grid>
            </MotionPaper>
          </motion.div>

          {/* Tabs Section */}
          <motion.div variants={itemVariants}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs 
                value={activeTab} 
                onChange={handleTabChange} 
                variant="fullWidth"
                textColor="primary"
                indicatorColor="primary"
              >
                <Tab icon={<EmojiEvents />} label="Tiers & Benefits" />
                <Tab icon={<Redeem />} label="Rewards" />
                <Tab icon={<History />} label="Activity" />
              </Tabs>
            </Box>
          </motion.div>

          {/* Tab Content */}
          <Box sx={{ mt: 2 }}>
            {/* Tiers & Benefits Tab */}
            {activeTab === 0 && (
              <MotionBox
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <Grid container spacing={3}>
                  {loyaltyTiers.map((tier, index) => (
                    <Grid item xs={12} sm={6} md={3} key={tier.name}>
                      <MotionCard
                        variants={itemVariants}
                        whileHover={cardHoverVariants.hover}
                        sx={{ 
                          height: '100%',
                          border: tier.name === user.tier ? '2px solid' : '1px solid',
                          borderColor: tier.name === user.tier ? 'primary.main' : 'divider',
                          position: 'relative'
                        }}
                      >
                        {tier.name === user.tier && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 10,
                              right: 10,
                              bgcolor: 'primary.main',
                              color: 'white',
                              borderRadius: '50%',
                              width: 24,
                              height: 24,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 1
                            }}
                          >
                            <CheckCircle fontSize="small" />
                          </Box>
                        )}
                        
                        <Box 
                          sx={{ 
                            height: 8, 
                            bgcolor: tier.color,
                            width: '100%'
                          }} 
                        />
                        
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: tier.color }}>
                            {tier.name}
                          </Typography>
                          
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            {tier.pointsRequired} points required
                          </Typography>
                          
                          <List dense>
                            {tier.benefits.map((benefit, i) => (
                              <ListItem key={i} disableGutters>
                                <ListItemIcon sx={{ minWidth: 30 }}>
                                  <CheckCircle fontSize="small" color="primary" />
                                </ListItemIcon>
                                <ListItemText primary={benefit} />
                              </ListItem>
                            ))}
                          </List>
                        </CardContent>
                      </MotionCard>
                    </Grid>
                  ))}
                </Grid>
              </MotionBox>
            )}

            {/* Rewards Tab */}
            {activeTab === 1 && (
              <MotionBox
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <Grid container spacing={3}>
                  {availableRewards.map((reward, index) => (
                    <Grid item xs={12} sm={6} md={4} key={reward.id}>
                      <MotionCard
                        variants={itemVariants}
                        whileHover={cardHoverVariants.hover}
                        sx={{ height: '100%' }}
                      >
                        <CardMedia
                          component="img"
                          height="140"
                          image={reward.image}
                          alt={reward.name}
                        />
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            {reward.name}
                          </Typography>
                          
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                            <Chip 
                              icon={<Stars />} 
                              label={`${reward.points} points`} 
                              color="primary" 
                              variant="outlined"
                            />
                            
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Button 
                                variant="contained" 
                                size="small"
                                disabled={user.points < reward.points}
                              >
                                Redeem
                              </Button>
                            </motion.div>
                          </Box>
                        </CardContent>
                      </MotionCard>
                    </Grid>
                  ))}
                </Grid>
              </MotionBox>
            )}

            {/* Activity Tab */}
            {activeTab === 2 && (
              <MotionBox
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <Paper sx={{ p: 0 }}>
                  <List>
                    {recentActivities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        variants={itemVariants}
                      >
                        <ListItem
                          divider={index < recentActivities.length - 1}
                          sx={{ py: 2 }}
                        >
                          <ListItemIcon>
                            {activity.type === 'earned' ? (
                              <LocalOffer color="success" />
                            ) : (
                              <Redeem color="primary" />
                            )}
                          </ListItemIcon>
                          <ListItemText
                            primary={activity.description}
                            secondary={activity.date}
                          />
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography 
                              variant="body1" 
                              color={activity.type === 'earned' ? 'success.main' : 'primary.main'}
                              fontWeight="bold"
                            >
                              {activity.type === 'earned' ? '+' : '-'}{activity.points} points
                            </Typography>
                          </Box>
                        </ListItem>
                      </motion.div>
                    ))}
                  </List>
                </Paper>
              </MotionBox>
            )}
          </Box>
        </MotionBox>
      </Container>
    </PageTransition>
  );
};

export default LoyaltyPage;