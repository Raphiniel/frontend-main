// components/RealTimeMap.jsx
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Box,
  Typography,
  Avatar,
  Chip,
  Paper,
  CircularProgress,
} from '@mui/material';
import { Close, LocationOn, Refresh } from '@mui/icons-material';

const RealTimeMap = ({ open, onClose }) => {
  const [users, setUsers] = useState([]);
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRealTimeData = async () => {
    try {
      setLoading(true);
      
      // Simulate API loading
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockUsers = [
        { 
          id: 1, 
          username: 'alvin', 
          first_name: 'Alvin',
          role: 'admin',
          location: 'Harare Central', 
          lastSeen: new Date().toISOString()
        },
        { 
          id: 2, 
          username: 'driver1', 
          first_name: 'John',
          role: 'driver',
          location: 'Bulawayo Depot', 
          lastSeen: new Date(Date.now() - 5 * 60000).toISOString()
        },
        { 
          id: 3, 
          username: 'conductor1', 
          first_name: 'Sarah',
          role: 'conductor',
          location: 'Mutare Station', 
          lastSeen: new Date(Date.now() - 2 * 60000).toISOString()
        }
      ];

      const mockBuses = [
        {
          id: 1,
          bus_number: 'BUS-001',
          license_plate: 'ABC123',
          route: 'Route 101',
          status: 'in_progress',
          speed: 65,
          last_update: new Date().toISOString()
        },
        {
          id: 2,
          bus_number: 'BUS-002',
          license_plate: 'DEF456',
          route: 'Route 102',
          status: 'in_progress',
          speed: 45,
          last_update: new Date().toISOString()
        }
      ];

      setUsers(mockUsers);
      setBuses(mockBuses);
      
    } catch (error) {
      console.error('Error fetching map data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchRealTimeData();
    }
  }, [open]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'in_progress': return '#4caf50';
      case 'stopped': return '#f44336';
      case 'maintenance': return '#ff9800';
      default: return '#9e9e9e';
    }
  };

  const formatTime = (timeString) => {
    return new Date(timeString).toLocaleTimeString();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center">
            <LocationOn sx={{ mr: 1, color: '#1976d2' }} />
            <Typography variant="h6">
              Real-Time Tracking
            </Typography>
          </Box>
          <Box>
            <IconButton onClick={fetchRealTimeData} disabled={loading} sx={{ mr: 1 }}>
              <Refresh />
            </IconButton>
            <IconButton onClick={onClose}>
              <Close />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 }}>
            <CircularProgress size={60} sx={{ color: '#1976d2' }} />
          </Box>
        ) : (
          <Box sx={{ p: 2 }}>
            <Box sx={{ textAlign: 'center', mb: 3, p: 3, bgcolor: '#f5f7fa', borderRadius: 2 }}>
              <Typography variant="h6" color="primary" gutterBottom>
                🗺️ Map Integration Coming Soon
              </Typography>
              <Typography variant="body1">
                Real-time map tracking will be available in the next update!
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="h6" gutterBottom>
                Online Users ({users.length})
              </Typography>
              {users.map((user) => (
                <Paper key={user.id} sx={{ p: 2, mb: 1 }}>
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: '#1976d2' }}>
                      {user.first_name?.[0] || user.username[0].toUpperCase()}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1">
                        {user.first_name || user.username}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {user.role} • {user.location}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Last seen: {formatTime(user.lastSeen)}
                      </Typography>
                    </Box>
                    <Chip
                      label="Online"
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                  </Box>
                </Paper>
              ))}
              
              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Active Buses ({buses.length})
              </Typography>
              {buses.map((bus) => (
                <Paper key={bus.id} sx={{ p: 2, mb: 1 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    🚌 {bus.bus_number} - {bus.route}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    {bus.license_plate}
                  </Typography>
                  <Box display="flex" alignItems="center" sx={{ mt: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: getStatusColor(bus.status),
                        mr: 1
                      }}
                    />
                    <Typography variant="body2">
                      Status: {bus.status.replace('_', ' ')}
                      {bus.speed > 0 && ` • ${Math.round(bus.speed)} km/h`}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="textSecondary">
                    Updated: {formatTime(bus.last_update)}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button onClick={fetchRealTimeData} disabled={loading}>
          Refresh Data
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RealTimeMap;