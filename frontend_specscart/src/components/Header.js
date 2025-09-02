import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  InputBase,
  IconButton,
  Badge,
} from '@mui/material';
import {
  Search as SearchIcon,
  ShoppingCart as CartIcon,
  Favorite as WishlistIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';
import { Link } from 'react-router-dom';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '40ch',
    },
  },
}));

const Header = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#fff', color: '#333' }}>
      <Container maxWidth="xl">
        <Toolbar>
          {/* Logo */}
          <Box
          component={Link}
          to="/"
          sx={{
            flexGrow: 0,
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
          >
          <Box
            component="img"
            src="https://specscart.co.uk/_next/static/media/specscart-logo.9cb5bf73.svg"
            alt="Specscart Logo"
            sx={{ height: 40, width: 'auto' }}
          />
          </Box>

          {/* Navigation Links */}
          <Box sx={{ flexGrow: 1, display: 'flex', ml: 4 }}>
            <Button
              color="inherit"
              sx={{ mx: 1, textTransform: 'none', fontWeight: 500 }}
            >
              Glasses
            </Button>
            <Button
              color="inherit"
              sx={{ mx: 1, textTransform: 'none', fontWeight: 500 }}
            >
              Sunglasses
            </Button>
            <Button
              color="inherit"
              sx={{ mx: 1, textTransform: 'none', fontWeight: 500 }}
            >
              Lenses
            </Button>
            <Button
              color="inherit"
              sx={{ mx: 1, textTransform: 'none', fontWeight: 500 }}
            >
              Try At Home
            </Button>
          </Box>

          {/* Search Bar */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search for glasses, sunglasses, lenses..."
              inputProps={{ 'aria-label': 'search' }}
            />
          </Search>

          {/* Right Side Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton color="inherit" sx={{ mx: 1 }}>
              <WishlistIcon />
            </IconButton>
            <IconButton color="inherit" sx={{ mx: 1 }}>
              <Badge badgeContent={0} color="secondary">
                <CartIcon />
              </Badge>
            </IconButton>
            <IconButton color="inherit" sx={{ mx: 1 }}>
              <PersonIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
