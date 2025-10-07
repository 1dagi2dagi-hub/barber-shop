import React from 'react';
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Box,
  Chip
} from '@mui/material';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

const AnimatedServiceCard = ({ 
  service, 
  selected = false, 
  onClick, 
  index = 0 
}) => {
  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: index * 0.1,
        duration: 0.4
      }}
      whileHover={{ 
        y: -10,
        boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.15)",
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        height: '100%',
        position: 'relative',
        border: selected ? '2px solid' : '1px solid',
        borderColor: selected ? 'primary.main' : 'divider',
        transform: selected ? 'scale(1.02)' : 'scale(1)',
        transition: 'all 0.2s ease-in-out'
      }}
    >
      {selected && (
        <Chip
          label="Selected"
          color="primary"
          size="small"
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 1
          }}
        />
      )}
      <CardMedia
        component="img"
        height="140"
        image={service.image}
        alt={service.name}
      />
      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom>
          {service.name}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {service.duration}
          </Typography>
          <Typography variant="body2" fontWeight="bold" color="primary">
            ${service.price}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {service.description}
        </Typography>
      </CardContent>
    </MotionCard>
  );
};

export default AnimatedServiceCard;