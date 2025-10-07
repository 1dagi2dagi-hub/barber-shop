import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Typography, 
  Grid, 
  Paper, 
  Box,
  Card,
  CardContent,
  CardHeader,
  LinearProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Button,
  Chip
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import EventIcon from '@mui/icons-material/Event';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const LoyaltyPage: React.FC = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  
  // In a real app, this would come from Redux
  const mockLoyaltyData = {
    points: 750,
    visits: 15,
    currentTier: 'Silver',
    nextTier: 'Gold',
    pointsToNextTier: 250,
    totalPointsForNextTier: 1000,
    recentTransactions: [
      { date: '2023-10-15', service: 'Haircut', points: 50 },
      { date: '2023-09-28', service: 'Beard Trim', points: 30 },
      { date: '2023-09-10', service: 'Hair Coloring', points: 100 },
    ]
  };

  // Loyalty tiers from Redux store
  const loyaltyTiers = useSelector((state: RootState) => state.loyalty.tiers);

  const calculateProgress = () => {
    return (mockLoyaltyData.points / mockLoyaltyData.totalPointsForNextTier) * 100;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {t('loyaltyProgram')}
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 3 }}>
            <CardHeader title={t('yourLoyaltyStatus')} />
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body1">
                  {t('currentTier')}: 
                </Typography>
                <Chip 
                  label={mockLoyaltyData.currentTier} 
                  color={
                    mockLoyaltyData.currentTier === 'Bronze' ? 'default' :
                    mockLoyaltyData.currentTier === 'Silver' ? 'primary' :
                    mockLoyaltyData.currentTier === 'Gold' ? 'warning' : 'secondary'
                  }
                />
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body1">
                  {t('totalPoints')}: 
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {mockLoyaltyData.points}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body1">
                  {t('totalVisits')}: 
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {mockLoyaltyData.visits}
                </Typography>
              </Box>
              
              <Box sx={{ mt: 3 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {mockLoyaltyData.pointsToNextTier} {t('pointsToNextTier')} ({mockLoyaltyData.nextTier})
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={calculateProgress()} 
                  sx={{ height: 10, borderRadius: 5 }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                  <Typography variant="caption">{mockLoyaltyData.currentTier}</Typography>
                  <Typography variant="caption">{mockLoyaltyData.nextTier}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title={t('recentTransactions')} />
            <CardContent>
              <List>
                {mockLoyaltyData.recentTransactions.map((transaction, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <EventIcon />
                      </ListItemIcon>
                      <ListItemText 
                        primary={transaction.service} 
                        secondary={transaction.date} 
                      />
                      <Chip 
                        label={`+${transaction.points} ${t('points')}`} 
                        color="primary" 
                        size="small" 
                      />
                    </ListItem>
                    {index < mockLoyaltyData.recentTransactions.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardHeader title={t('loyaltyTiers')} />
            <CardContent>
              {loyaltyTiers.map((tier, index) => (
                <Paper 
                  key={index} 
                  elevation={1} 
                  sx={{ 
                    p: 2, 
                    mb: 2, 
                    borderLeft: 6, 
                    borderColor: 
                      tier.name === 'Bronze' ? 'warning.light' :
                      tier.name === 'Silver' ? 'primary.light' :
                      tier.name === 'Gold' ? 'warning.main' : 'secondary.main',
                    bgcolor: mockLoyaltyData.currentTier === tier.name ? 'action.hover' : 'background.paper'
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h6">
                      {tier.name} {t('tier')}
                    </Typography>
                    <Chip 
                      icon={<StarIcon />} 
                      label={`${tier.pointsRequired}+ ${t('points')}`} 
                      color={
                        tier.name === 'Bronze' ? 'default' :
                        tier.name === 'Silver' ? 'primary' :
                        tier.name === 'Gold' ? 'warning' : 'secondary'
                      }
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {tier.description}
                  </Typography>
                  
                  <List dense>
                    {tier.benefits.map((benefit, i) => (
                      <ListItem key={i} disableGutters>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          {i % 2 === 0 ? <CardGiftcardIcon color="primary" /> : <LocalOfferIcon color="secondary" />}
                        </ListItemIcon>
                        <ListItemText primary={benefit} />
                      </ListItem>
                    ))}
                  </List>
                  
                  {mockLoyaltyData.currentTier !== tier.name && tier.pointsRequired > mockLoyaltyData.points && (
                    <Button 
                      variant="outlined" 
                      fullWidth 
                      sx={{ mt: 1 }}
                    >
                      {t('pointsNeeded', { count: tier.pointsRequired - mockLoyaltyData.points })}
                    </Button>
                  )}
                  
                  {mockLoyaltyData.currentTier === tier.name && (
                    <Chip 
                      label={t('currentTier')} 
                      color="success" 
                      sx={{ mt: 1 }}
                    />
                  )}
                </Paper>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LoyaltyPage;