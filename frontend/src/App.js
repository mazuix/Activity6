import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { ThemeProvider, CssBaseline } from '@mui/material'; 
import theme from './themes'; 

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MovieDetails from './pages/MovieDetails';

// --- Guard Components ---

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  
  return children;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/movie/:id" element={
               <ProtectedRoute>
                 <MovieDetails />
               </ProtectedRoute>
            } />

            <Route path="/" element={<Navigate to="/login" />} />

            <Route path="*" element={<Navigate to="/login" />} />
            
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;