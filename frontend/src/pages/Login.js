import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box, Paper, Alert, Link } from '@mui/material';
import { styled } from '@mui/material/styles';

// Styled components - minimal and clean
const GradientContainer = styled(Box)({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'radial-gradient(circle at top, #12061f 0%, #0a0a0a 45%)',
});

const StyledPaper = styled(Paper)({
  padding: '48px',
  borderRadius: '16px',
  background: '#1a1a1a',
  border: '1px solid #333',
  maxWidth: '400px',
  width: '100%',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
});

const StyledTextField = styled(TextField)({
  '& .MuiInputLabel-root': {
    color: '#999',
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#8a2be2',
  },
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    '& fieldset': {
      borderColor: '#333',
    },
    '&:hover fieldset': {
      borderColor: '#555',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#8a2be2',
    },
  },
  '& .MuiInputBase-input': {
    color: '#fff',
  },
});

const StyledButton = styled(Button)({
  padding: '12px',
  background: 'linear-gradient(135deg, #8a2be2, #6f1bd1)', 
  color: '#fff',
  fontWeight: 600,
  '&:hover': {
    background: 'linear-gradient(135deg, #7a1bd2, #5e14b8)',
  },
});

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = isLogin ? "Login | Cineverse" : "Register | Cineverse";
  }, [isLogin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // --- LOGIN ---
        const res = await api.post('/auth/login', { username, password });
        login(res.data.user, res.data.access_token);
        
        // FIX: Always navigate to Dashboard, even if Admin.
        // The "Admin Panel" button will appear there automatically.
        navigate('/dashboard'); 

      } else {
        // --- REGISTER ---
        await api.post('/auth/register', { 
          username, 
          password, 
          role: 'user' 
        });
        setSuccess('Registration successful! Please login.');
        setIsLogin(true); 
      }
    } catch (err) {
      setError(isLogin ? 'Invalid Credentials' : 'Username already exists');
    }
  };

  return (
    <GradientContainer>
      <Container maxWidth="sm" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <StyledPaper elevation={0}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#fff',
                mb: 0.5,
                letterSpacing: '1px'
              }}
            >
              {isLogin ? 'CINEVERSE' : 'JOIN US'}
            </Typography>
            <Typography variant="body2" sx={{ color: '#999' }}>
              {isLogin ? 'Welcome back' : 'Create your account'}
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 2,
                  backgroundColor: 'rgba(211, 47, 47, 0.1)',
                  color: '#ff6b6b',
                  border: '1px solid rgba(211, 47, 47, 0.2)',
                }}
              >
                {error}
              </Alert>
            )}
            {success && (
              <Alert 
                severity="success" 
                sx={{ 
                  mb: 2,
                  backgroundColor: 'rgba(46, 125, 50, 0.1)',
                  color: '#69f0ae',
                  border: '1px solid rgba(46, 125, 50, 0.2)',
                }}
              >
                {success}
              </Alert>
            )}

            <StyledTextField
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              margin="normal"
              autoComplete="username"
            />

            <StyledTextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              margin="normal"
              autoComplete="current-password"
            />

            <StyledButton
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              {isLogin ? 'Log In' : 'Sign Up'}
            </StyledButton>

            <Box sx={{ textAlign: 'center' }}>
              <Link
                component="button"
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setSuccess('');
                }}
                sx={{
                  color: '#999',
                  fontSize: '14px',
                  textDecoration: 'none',
                  '&:hover': {
                    color: '#8a2be2',
                    textDecoration: 'underline'
                  },
                }}
              >
                {isLogin ? "Create an account" : "Back to login"}
              </Link>
            </Box>
          </Box>
        </StyledPaper>
      </Container>
    </GradientContainer>
  );
};

export default Login;