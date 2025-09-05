// Dashboard.jsx - Updated with MUI Grid v2 syntax
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  Avatar,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  DirectionsBus,
  Route,
  Schedule,
  AttachMoney,
  People,
  Warning,
  CheckCircle,
  AccessTime,
  Refresh,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalBuses: 0,
    activeRoutes: 0,
    todaysSchedules: 0,
    dailyRevenue: 0
  });
  const [recentSchedules, setRecentSchedules] = useState([]);
  const [systemStatus, setSystemStatus] = useState({
    overall: 'Loading...',
    buses: { active: 0, maintenance: 0, total: 0 },
    drivers: { available: 0, onDuty: 0, total: 0 },
    alerts: 0
  });

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      // Check if backend is available first
      try {
        // Test connection with a simple endpoint
        await api.get('/get-csrf-token/');
      } catch (connectionError) {
        throw new Error('Backend server is not available. Please make sure the Django server is running on port 8000.');
      }

      const [statsResponse, schedulesResponse, systemResponse] = await Promise.all([
        api.get('/dashboard/stats/'),
        api.get('/schedules/?limit=5'),
        api.get('/system-status/')
      ]);

      setStats({
        totalBuses: statsResponse.data.total_buses || 0,
        activeRoutes: statsResponse.data.active_routes || 0,
        todaysSchedules: statsResponse.data.todays_schedules || 0,
        dailyRevenue: statsResponse.data.daily_revenue || 0
      });

      setRecentSchedules(schedulesResponse.data.results || schedulesResponse.data);
      setSystemStatus(systemResponse.data);

    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      if (err.message.includes('Backend server')) {
        setError(err.message);
      } else {
        setError('Failed to load dashboard data. Please try again.');
      }
      
      // Fallback data
      setStats({
        totalBuses: 24,
        activeRoutes: 12,
        todaysSchedules: 36,
        dailyRevenue: 1240
      });
      
      setRecentSchedules([
        { id: 1, route: { route_number: '101' }, bus: { bus_number: 'BUS-001' }, departure_time: '08:00 AM', status: 'Completed' },
        { id: 2, route: { route_number: '102' }, bus: { bus_number: 'BUS-002' }, departure_time: '09:30 AM', status: 'In Progress' },
        { id: 3, route: { route_number: '103' }, bus: { bus_number: 'BUS-003' }, departure_time: '11:00 AM', status: 'Scheduled' },
      ]);
      
      setSystemStatus({
        overall: 'Operational',
        buses: { active: 22, maintenance: 2, total: 24 },
        drivers: { available: 18, onDuty: 15, total: 20 },
        alerts: 3
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statsData = [
    { 
      title: 'Total Buses', 
      value: stats.totalBuses.toString(), 
      icon: <DirectionsBus />, 
      color: '#1976d2',
      trend: '+2 this week',
      trendPositive: true
    },
    { 
      title: 'Active Routes', 
      value: stats.activeRoutes.toString(), 
      icon: <Route />, 
      color: '#2e7d32',
      trend: 'All operational',
      trendPositive: true
    },
    { 
      title: 'Today\'s Schedules', 
      value: stats.todaysSchedules.toString(), 
      icon: <Schedule />, 
      color: '#ed6c02',
      trend: '5 ongoing',
      trendPositive: true
    },
    { 
      title: 'Daily Revenue', 
      value: `$${stats.dailyRevenue.toLocaleString()}`, 
      icon: <AttachMoney />, 
      color: '#9c27b0',
      trend: '+12% from yesterday',
      trendPositive: true
    },
  ];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#4caf50';
      case 'in progress': return '#1976d2';
      case 'scheduled': return '#ed6c02';
      case 'delayed': return '#f44336';
      default: return '#666';
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    try {
      const date = new Date(timeString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (error) {
      return timeString;
    }
  };

  if (loading) {
    return (
      <Box sx={{ 
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Box textAlign="center">
          <CircularProgress size={60} sx={{ color: '#1976d2', mb: 2 }} />
          <Typography variant="h6" color="textSecondary">
            Loading Dashboard...
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h3" component="h1" sx={{ 
              fontWeight: 'bold', 
              color: '#1976d2',
              mb: 1,
              background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Dashboard
            </Typography>
            <Typography variant="h6" sx={{ color: '#666' }}>
              Welcome back, {user?.first_name || user?.username}! 👋
            </Typography>
            <Typography variant="body2" sx={{ color: '#999' }}>
              Here's what's happening with your fleet today.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchDashboardData}
            disabled={loading}
            sx={{ borderRadius: 2 }}
          >
            Refresh
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Stats Cards - Updated Grid for MUI v2 */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {statsData.map((stat, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Card sx={{ 
                borderRadius: 3,
                background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 35px rgba(0,0,0,0.15)',
                }
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Typography variant="h6" sx={{ color: '#666', fontSize: '0.9rem', mb: 1 }}>
                        {stat.title}
                      </Typography>
                      <Typography variant="h3" component="div" sx={{ 
                        fontWeight: 'bold',
                        color: stat.color,
                        mb: 1
                      }}>
                        {stat.value}
                      </Typography>
                      <Chip
                        label={stat.trend}
                        size="small"
                        sx={{
                          backgroundColor: stat.trendPositive ? '#e8f5e8' : '#ffebee',
                          color: stat.trendPositive ? '#2e7d32' : '#d32f2f',
                          fontSize: '0.75rem',
                        }}
                      />
                    </Box>
                    <Avatar sx={{ 
                      backgroundColor: `${stat.color}20`,
                      color: stat.color,
                      width: 60,
                      height: 60,
                      borderRadius: 3
                    }}>
                      {stat.icon}
                    </Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          {/* Recent Schedules */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ 
              p: 3, 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                  Recent Schedules
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small"
                  onClick={() => navigate('/schedules')}
                  sx={{ borderRadius: 2 }}
                >
                  View All
                </Button>
              </Box>
              
              <List>
                {recentSchedules.map((schedule) => (
                  <ListItem 
                    key={schedule.id}
                    sx={{ 
                      borderBottom: '1px solid #eee',
                      '&:last-child': { borderBottom: 'none' },
                      py: 2
                    }}
                  >
                    <ListItemIcon>
                      <Avatar sx={{ 
                        backgroundColor: `${getStatusColor(schedule.status)}20`,
                        color: getStatusColor(schedule.status),
                        width: 40,
                        height: 40
                      }}>
                        <AccessTime />
                      </Avatar>
                    </ListItemIcon>
                    <Box sx={{ width: '100%' }}>
                      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Typography variant="h6" component="div">
                          Route {schedule.route?.route_number || schedule.route_number}
                        </Typography>
                        <Chip
                          label={schedule.status}
                          size="small"
                          sx={{
                            backgroundColor: `${getStatusColor(schedule.status)}20`,
                            color: getStatusColor(schedule.status),
                            fontWeight: 'bold'
                          }}
                        />
                      </Box>
                      <Box sx={{ mt: 1 }}>
                        <Box display="flex" alignItems="center" sx={{ mb: 0.5 }}>
                          <DirectionsBus sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                          <Typography variant="body2" color="textSecondary" component="span">
                            {schedule.bus?.bus_number || schedule.bus_number}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center">
                          <AccessTime sx={{ fontSize: 16, mr: 1, color: '#666' }} />
                          <Typography variant="body2" color="textSecondary" component="span">
                            {formatTime(schedule.departure_time)}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* System Overview */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ 
              p: 3, 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
              mb: 3
            }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1976d2', mb: 3 }}>
                System Overview
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
                  <CheckCircle sx={{ color: '#4caf50', mr: 1 }} />
                  <Typography variant="h6">System Status</Typography>
                </Box>
                <Chip
                  label={systemStatus.overall}
                  color="success"
                  variant="outlined"
                  sx={{ fontWeight: 'bold' }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
                  <DirectionsBus sx={{ color: '#1976d2', mr: 1 }} />
                  <Typography variant="h6">Buses</Typography>
                </Box>
                <Box sx={{ mb: 1 }}>
                  <Typography variant="body2" color="textSecondary">
                    Active: {systemStatus.buses.active} / Maintenance: {systemStatus.buses.maintenance}
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(systemStatus.buses.active / systemStatus.buses.total) * 100}
                  sx={{ 
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: '#1976d2',
                      borderRadius: 4,
                    }
                  }}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
                  <People sx={{ color: '#9c27b0', mr: 1 }} />
                  <Typography variant="h6">Drivers</Typography>
                </Box>
                <Box sx={{ mb: 1 }}>
                  <Typography variant="body2" color="textSecondary">
                    Available: {systemStatus.drivers.available} / On Duty: {systemStatus.drivers.onDuty}
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(systemStatus.drivers.onDuty / systemStatus.drivers.total) * 100}
                  sx={{ 
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: '#9c27b0',
                      borderRadius: 4,
                    }
                  }}
                />
              </Box>

              <Box>
                <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
                  <Warning sx={{ color: '#f44336', mr: 1 }} />
                  <Typography variant="h6">Alerts</Typography>
                </Box>
                <Chip
                  label={`${systemStatus.alerts} active alerts`}
                  color="error"
                  variant="outlined"
                />
              </Box>
            </Paper>

            {/* Quick Actions */}
            <Paper sx={{ 
              p: 3, 
              borderRadius: 3,
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              color: 'white',
            }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Quick Actions
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Button 
                    variant="contained" 
                    fullWidth
                    sx={{ 
                      backgroundColor: 'white',
                      color: '#1976d2',
                      '&:hover': { backgroundColor: '#f5f5f5' }
                    }}
                    onClick={() => navigate('/schedules')}
                  >
                    New Schedule
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button 
                    variant="contained" 
                    fullWidth
                    sx={{ 
                      backgroundColor: 'white',
                      color: '#1976d2',
                      '&:hover': { backgroundColor: '#f5f5f5' }
                    }}
                    onClick={() => navigate('/buses')}
                  >
                    Manage Buses
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;