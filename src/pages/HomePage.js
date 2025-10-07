import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Button, 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia,
  CardActions
} from '@mui/material';
import { 
  ContentCut, 
  Star, 
  AccessTime, 
  ArrowForward
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const HomePage = () => {
  // Animation variants
  const pageVariants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  const services = [
    { 
      title: "Haircut", 
      description: "Professional haircut services tailored to your style", 
      icon: <ContentCut fontSize="large" />,
      image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    { 
      title: "Beard Trim", 
      description: "Expert beard trimming and styling for a sharp look", 
      icon: <Star fontSize="large" />,
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    { 
      title: "Hair Styling", 
      description: "Complete styling services for any occasion", 
      icon: <AccessTime fontSize="large" />,
      image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
  ];

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {/* Hero Section */}
      <Box 
        sx={{ 
          height: { xs: '70vh', md: '80vh' },
          position: 'relative',
          backgroundImage: 'url(https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1
          }
        }}
      >
        <Container sx={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Typography 
              variant="h2" 
              component="h1" 
              color="white" 
              fontWeight="bold"
              sx={{ mb: 2 }}
            >
              Welcome to Modern Barber
            </Typography>
          </motion.div>
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Typography 
              variant="h5" 
              color="white" 
              sx={{ mb: 4 }}
            >
              Experience premium grooming services with our expert stylists
            </Typography>
          </motion.div>
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              component={Link}
              to="/booking"
              variant="contained"
              size="large"
              color="primary"
              endIcon={<ArrowForward />}
              sx={{ 
                mr: 2, 
                px: 4, 
                py: 1.5,
                fontSize: '1.1rem'
              }}
              component={motion.button}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </Button>
          </motion.div>
        </Container>
      </Box>

      {/* Services Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography 
              variant="h3" 
              component="h2" 
              fontWeight="bold"
              sx={{ mb: 2 }}
            >
              Our Services
            </Typography>
          </motion.div>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Typography 
              variant="h6" 
              color="text.secondary"
              sx={{ maxWidth: '700px', mx: 'auto' }}
            >
              Discover our range of premium barber services
            </Typography>
          </motion.div>
        </Box>

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card
                  component={motion.div}
                  whileHover={{ 
                    y: -10,
                    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
                  }}
                  sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={service.image}
                    alt={service.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ 
                        mr: 2, 
                        color: 'primary.main',
                        backgroundColor: 'primary.light',
                        opacity: 0.2,
                        borderRadius: '50%',
                        p: 1,
                        display: 'flex'
                      }}>
                        {service.icon}
                      </Box>
                      <Typography variant="h5" component="h3" fontWeight="bold">
                        {service.title}
                      </Typography>
                    </Box>
                    <Typography variant="body1" color="text.secondary">
                      {service.description}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button 
                      size="small" 
                      endIcon={<ArrowForward />}
                      component={Link}
                      to="/booking"
                    >
                      Learn More
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box sx={{ 
        py: 10,
        background: 'linear-gradient(45deg, #3f51b5 30%, #757de8 90%)',
        color: 'white'
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Typography 
                  variant="h3" 
                  component="h2" 
                  fontWeight="bold"
                  sx={{ mb: 2 }}
                >
                  Ready to look your best?
                </Typography>
                
                <Typography 
                  variant="h6"
                  sx={{ mb: 4, opacity: 0.9 }}
                >
                  Book your appointment today and experience the difference
                </Typography>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <Button
                  component={Link}
                  to="/booking"
                  variant="contained"
                  size="large"
                  color="secondary"
                  endIcon={<ArrowForward />}
                  sx={{ 
                    px: 4, 
                    py: 1.5,
                    fontSize: '1.1rem'
                  }}
                  component={motion.button}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Appointment
                </Button>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </motion.div>
  );
};

export default HomePage;