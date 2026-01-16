import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import {
  AppBar, Toolbar, Typography, Button, Container, Card, CardContent,
  Rating, Box, Divider, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, CardMedia, MenuItem
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { Film, LogOut, Plus, Star } from 'lucide-react';

/* =======================
   CONSTANTS
======================= */
const currentYear = new Date().getFullYear();
const YEARS = Array.from(new Array(130), (_, i) => currentYear + 10 - i);

/* =======================
   STYLED COMPONENTS
======================= */
const StyledAppBar = styled(AppBar)({
  background: 'linear-gradient(90deg, #0a0a0a, #140a22)',
  borderBottom: '1px solid #2a2a2a',
  boxShadow: 'none',
});

const DashboardWrapper = styled(Box)({
  minHeight: '100vh',
  background: 'radial-gradient(circle at top, #12061f 0%, #0a0a0a 45%)',
  paddingBottom: '80px',
});

const MovieGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gap: '24px',
  gridTemplateColumns: '1fr',
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  [theme.breakpoints.up('lg')]: {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
}));

const MovieCard = styled(Card)({
  background: '#151515',
  border: '1px solid #2a2a2a',
  borderRadius: '16px',
  height: '200px', 
  width: '100%',
  display: 'flex',
  flexDirection: 'row', 
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.25s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: '#8a2be2',
    boxShadow: '0 10px 30px rgba(138,43,226,0.15)',
  },
});

const ViewButton = styled(Button)({
  background: 'linear-gradient(135deg, #8a2be2, #6f1bd1)',
  color: '#fff',
  fontSize: '0.75rem',
  fontWeight: 600,
  borderRadius: '8px',
  textTransform: 'none',
  padding: '6px 16px',
  '&:hover': {
    background: 'linear-gradient(135deg, #7a1bd2, #5e14b8)',
  },
});

const NavButton = styled(Button)({
  color: '#aaa',
  textTransform: 'none',
  fontWeight: 500,
  '&:hover': { color: '#fff', background: 'rgba(255,255,255,0.05)' },
});

const StyledDialog = styled(Dialog)({
  '& .MuiDialog-paper': {
    background: '#141414',
    border: '1px solid #2a2a2a',
    borderRadius: '16px',
    minWidth: '520px',
    maxHeight: '85vh',
    overflow: 'hidden',
  },
});

const StyledTextField = styled(TextField)({
  marginTop: '16px',
  '& .MuiInputLabel-root': { color: '#9a9a9a' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#a873ff' },
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    borderRadius: '10px',
    '& fieldset': { borderColor: '#333' },
    '&:hover fieldset': { borderColor: '#555' },
    '&.Mui-focused fieldset': { borderColor: '#8a2be2' },
  },
  '& .MuiSelect-icon': { color: '#fff' },
});

const PosterImage = styled(CardMedia)({
  width: '130px', 
  height: '100%',
  objectFit: 'cover',
  flexShrink: 0,
});

const PlaceholderPoster = styled(Box)({
  width: '130px',
  height: '100%',
  background: '#1a1a1a',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#555',
  flexShrink: 0,
});

/* =======================
   COMPONENT
======================= */
const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [openAdd, setOpenAdd] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    releaseDate: '',
    posterUrl: '',
  });

  useEffect(() => {
    document.title = 'Browse Movies | Cineverse';
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await api.get('/movies');
      setMovies(res.data);
    } catch {
      console.error('Failed to fetch movies');
    }
  };

  const handleAddMovie = async () => {
    try {
      await api.post('/movies', formData);
      setOpenAdd(false);
      setFormData({ title: '', description: '', releaseDate: '', posterUrl: '' });
      fetchMovies();
    } catch {
      alert('Failed to add movie');
    }
  };

  return (
    <DashboardWrapper>
      <StyledAppBar position="static">
        <Toolbar variant="dense">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
            <Film size={24} color="#8a2be2" />
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 800, fontSize: '1.1rem' }}>
              CINEVERSE
            </Typography>
          </Box>

          <Typography sx={{ mr: 3, color: '#888', fontSize: 13 }}>
            Hello, <span style={{ color: '#fff' }}>{user?.username}</span>
          </Typography>

          {user?.role === 'admin' && (
            <NavButton
              startIcon={<Plus size={16} />}
              onClick={(e) => {
                e.stopPropagation();
                setOpenAdd(true);
              }}
              size="small"
              // CHANGE 1: ADDED MARGIN RIGHT FOR SPACING
              sx={{ mr: 2, borderColor: 'rgba(138,43,226,0.5)', border: '1px solid', color: '#a873ff' }}
            >
              Add Movie
            </NavButton>
          )}

          <NavButton startIcon={<LogOut size={16} />} onClick={logout} size="small">
            Logout
          </NavButton>
        </Toolbar>
      </StyledAppBar>

      <Container maxWidth="lg" sx={{ mt: 5 }}>
        <MovieGrid>
          {movies.map((movie) => (
            <MovieCard key={movie.id} onClick={() => navigate(`/movie/${movie.id}`)}>

              {/* POSTER LEFT */}
              {movie.posterUrl ? (
                <PosterImage component="img" image={movie.posterUrl} />
              ) : (
                <PlaceholderPoster>
                  <Film size={40} />
                </PlaceholderPoster>
              )}

              {/* CONTENT RIGHT */}
              <CardContent sx={{
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
                p: 2,
                '&:last-child': { pb: 2 }
              }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: '#fff',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    mb: 0.5
                  }}
                >
                  {movie.title}
                </Typography>

                <Typography sx={{ color: '#a873ff', fontSize: 12, mb: 1 }}>
                  {movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : 'N/A'}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#aaa',
                    fontSize: '0.8rem',
                    mb: 2,
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    wordBreak: 'break-word',
                  }}
                >
                  {movie.description}
                </Typography>

                {/* Footer: Numeric Rating + Button */}
                <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                  {/* CHANGE 2: SHOW NUMERIC RATING */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Star size={14} fill="#8a2be2" color="#8a2be2" style={{ marginRight: 4 }} />
                    <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>
                      {movie.averageRating ? Number(movie.averageRating).toFixed(1) : "0.0"}
                    </Typography>
                    <Typography sx={{ color: '#666', fontSize: '0.75rem', ml: 0.5 }}>
                      / 5
                    </Typography>
                  </Box>

                  <ViewButton size="small">Details</ViewButton>
                </Box>
              </CardContent>

            </MovieCard>
          ))}
        </MovieGrid>
      </Container>

      {/* ADD MOVIE DIALOG */}
      <StyledDialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle sx={{ color: '#fff', fontSize: '1.1rem' }}>Add New Movie</DialogTitle>

        <DialogContent sx={{ overflowY: 'auto' }}>
          <StyledTextField
            label="Movie Title"
            fullWidth size="small"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />

          <StyledTextField
            label="Description"
            fullWidth multiline rows={3} size="small"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <StyledTextField
            select
            label="Release Year"
            fullWidth size="small"
            value={formData.releaseDate ? new Date(formData.releaseDate).getFullYear() : ''}
            onChange={(e) =>
              setFormData({ ...formData, releaseDate: `${e.target.value}-01-01` })
            }
          >
            {YEARS.map((year) => (
              <MenuItem key={year} value={year}>
                {year}
              </MenuItem>
            ))}
          </StyledTextField>

          <StyledTextField
            label="Poster Image URL"
            fullWidth size="small"
            value={formData.posterUrl}
            onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
          />

          {formData.posterUrl && (
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <img
                src={formData.posterUrl}
                alt="Preview"
                style={{ maxWidth: '100%', maxHeight: 150, borderRadius: 10 }}
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenAdd(false)} sx={{ color: '#999' }}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleAddMovie} size="small" sx={{ bgcolor: '#8a2be2', textTransform: 'none' }}>
            Add Movie
          </Button>
        </DialogActions>
      </StyledDialog>
    </DashboardWrapper>
  );
};

export default Dashboard;