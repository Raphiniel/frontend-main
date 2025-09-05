import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

const BusManagement = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Bus Management
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography>
          Bus management functionality will be implemented here.
        </Typography>
      </Paper>
    </Box>
  );
};

export default BusManagement;