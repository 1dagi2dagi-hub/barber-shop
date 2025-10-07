import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia,
  Box
} from '@mui/material';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const { t } = useTranslation();

  const services = [
    { name: t('haircut'), image: 'https://via.placeholder.com/300x200?text=Haircut' },
    { name: t('shave'), image: 'https://via.placeholder.com/300x200?text=Shave' },
    { name: t('facial'), image: 'https://via.placeholder.com/300x200?text=Facial' },
    { name: t('styling'), image: 'https://via.placeholder.com/300x200?text=Styling' }
  ];

  return (
    <div>
      <Box 
        sx={{ 
          bgcolor: 'primary.main', 
          color: 'white', 
          p: 4, 
          borderRadius: 2,
          mb: 4,
          textAlign: 'center'
        }}
      >
        <Typography variant="h3" component="h1" gutterBottom>
          {t('welcome')}
        </Typography>
        <Typography variant="h6" paragraph>
          {t('barberShopName')} - {t('about')}
        </Typography>
        <Button 
          variant="contained" 
          color="secondary" 
          size="large"
          component={Link}
          to="/booking"
        >
          {t('bookNow')}
        </Button>
      </Box>

      <Typography variant="h4" component="h2" gutterBottom>
        {t('services')}
      </Typography>
      
      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} md={3} key={service.name}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={service.image}
                alt={service.name}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {service.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Typography variant="h4" component="h2" gutterBottom>
          {t('loyalty')}
        </Typography>
        <Typography paragraph>
          Join our loyalty program and earn points with every visit!
        </Typography>
        <Button 
          variant="outlined" 
          color="primary"
          component={Link}
          to="/loyalty"
        >
          {t('loyalty')}
        </Button>
      </Box>
    </div>
  );
};

export default HomePage;