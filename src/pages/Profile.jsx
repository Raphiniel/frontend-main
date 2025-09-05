import React from 'react';
import { Box, Typography, Paper, Avatar } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        My Profile
      </Typography>
      <Paper sx={{ p: 3, maxWidth: 600 }}>
        <Box display="flex" alignItems="center" sx={{ mb: 3 }}>
          <Avatar 
            sx={{ 
              width: 80, 
              height: 80, 
              mr: 3,
              backgroundColor: '#1976d2',
              fontSize: '2rem'
            }}
          >
            {user?.first_name?.[0] || user?.username?.[0] || 'U'}
          </Avatar>
          <Box>
            <Typography variant="h5">
              {user?.first_name || user?.username}
            </Typography>
            <Typography color="textSecondary">
              {user?.role}
            </Typography>
          </Box>
        </Box>
        
        <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
          Profile Details
        </Typography>
        <Typography>
          User profile functionality will be implemented here.
        </Typography>
      </Paper>
    </Box>
  );
};

export default Profile;