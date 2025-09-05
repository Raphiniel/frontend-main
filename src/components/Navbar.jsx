// components/Navbar.jsx
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  DirectionsBus,
  Logout,
  AccountCircle,
  Dashboard as DashboardIcon,
  Map as MapIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ onMapOpen }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleClose();
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleProfile = () => {
    handleClose();
    navigate('/profile');
  };

  const handleMapClick = () => {
    handleClose();
    if (onMapOpen) {
      onMapOpen();
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path === '/buses') return 'Bus Management';
    if (path === '/schedules') return 'Schedule Management';
    if (path === '/routes') return 'Route Management';
    if (path === '/profile') return 'My Profile';
    return 'Bus Fleet Management System';
  };

  return (
    <AppBar 
      position="static" 
      sx={{ 
        background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
      }}
    >
      <Toolbar>
        {/* Logo and Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
          <DirectionsBus sx={{ mr: 1 }} />
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            BFMS
          </Typography>
        </Box>

        {/* Page Title */}
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          {getPageTitle()}
        </Typography>

        {/* User Info and Menu */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Chip
            avatar={<Avatar sx={{ backgroundColor: '#ffd600', color: '#1976d2' }}>
              {user?.first_name?.[0] || user?.username?.[0] || 'U'}
            </Avatar>}
            label={
              <Box>
                <Typography variant="body2" sx={{ color: 'white', fontWeight: 'bold' }}>
                  {user?.first_name || user?.username}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {user?.role}
                </Typography>
              </Box>
            }
            variant="outlined"
            sx={{ 
              borderColor: 'rgba(255,255,255,0.3)',
              color: 'white',
              backgroundColor: 'rgba(255,255,255,0.1)',
            }}
          />
          
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenu}
            color="inherit"
            sx={{ 
              border: '2px solid rgba(255,255,255,0.3)',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
            }}
          >
            <MenuIcon />
          </IconButton>
          
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            sx={{ 
              '& .MuiPaper-root': {
                borderRadius: 2,
                boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                minWidth: 200,
              }
            }}
          >
            <MenuItem onClick={() => { handleClose(); navigate('/dashboard'); }}>
              <DashboardIcon sx={{ mr: 2, color: '#1976d2' }} />
              Dashboard
            </MenuItem>
            <MenuItem onClick={handleProfile}>
              <AccountCircle sx={{ mr: 2, color: '#1976d2' }} />
              My Profile
            </MenuItem>
            <MenuItem onClick={handleMapClick}>
              <MapIcon sx={{ mr: 2, color: '#1976d2' }} />
              View Map
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 2, color: '#f44336' }} />
              <Typography color="error">Logout</Typography>
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;