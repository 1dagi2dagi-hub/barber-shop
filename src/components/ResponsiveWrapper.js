import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';

/**
 * ResponsiveWrapper component
 * 
 * A utility component that wraps content and applies responsive styling
 * based on the current viewport size. This helps ensure consistent
 * responsive behavior across all pages.
 */
const ResponsiveWrapper = ({ children, padding = true, maxWidth = 'lg', ...props }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  // Determine padding based on screen size
  const getPadding = () => {
    if (!padding) return 0;
    
    if (isMobile) return 2;
    if (isTablet) return 3;
    return 4;
  };

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: theme.breakpoints.values[maxWidth] || '100%',
        mx: 'auto',
        px: getPadding(),
        py: padding ? 2 : 0,
        boxSizing: 'border-box',
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default ResponsiveWrapper;