import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { 
  Container, Typography, Box, Paper, Rating, TextField, Button, 
  Card, CardContent, IconButton, Avatar, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Trash2, ArrowLeft, MessageSquare, User, Pencil, AlertCircle, Film } from 'lucide-react';

/* =======================
   CONSTANTS
======================= */
const currentYear = new Date().getFullYear();
const YEARS = Array.from(new Array(130), (val, index) => currentYear + 10 - index);

/* =======================
   STYLED COMPONENTS
======================= */
const PageWrapper = styled(Box)({
  minHeight: '100vh',
  background: '#0a0a0a',
  paddingTop: '32px',
  paddingBottom: '64px',
});

const StyledPaper = styled(Paper)({
  background: '#151515',
  border: '1px solid #2a2a2a',
  borderRadius: '16px',
  padding: '24px',
});

const BackButton = styled(Button)({
  color: '#999',
  marginBottom: '16px',
  textTransform: 'none',
  fontSize: '0.85rem',
  '&:hover': { color: '#8a2be2', background: 'rgba(138, 43, 226, 0.1)' },
});

const MovieHeader = styled(Box)({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: '24px',
});

const PosterWrapper = styled(Box)({
  width: '160px', 
  flexShrink: 0,
  borderRadius: '12px',
  overflow: 'hidden',
  background: '#1a1a1a',
  aspectRatio: '2/3',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
});

const DetailPoster = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

const MovieInfo = styled(Box)({
  flexGrow: 1,
  minWidth: 0,
});

const StyledTextField = styled(TextField)({
  marginBottom: '12px',
  '& .MuiInputLabel-root': { color: '#9a9a9a', fontSize: '0.85rem' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#8a2be2' },
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    borderRadius: '10px',
    fontSize: '0.9rem',
    '& fieldset': { borderColor: '#333' },
    '&:hover fieldset': { borderColor: '#555' },
    '&.Mui-focused fieldset': { borderColor: '#8a2be2' },
  },
  '& .MuiInputBase-input': { color: '#fff' },
  '& .MuiSelect-icon': { color: '#fff' }, 
});

const StyledButton = styled(Button)({
  background: '#8a2be2',
  color: '#fff',
  fontWeight: 600,
  padding: '6px 16px',
  fontSize: '0.85rem',
  borderRadius: '8px',
  textTransform: 'none',
  '&:hover': { background: '#7a1bd2' },
});

const ReviewCard = styled(Card)({
  background: '#151515',
  border: '1px solid #2a2a2a',
  borderRadius: '12px',
  marginBottom: '10px',
});

const StyledDialog = styled(Dialog)({
  '& .MuiDialog-paper': {
    background: '#141414',
    border: '1px solid #2a2a2a',
    borderRadius: '16px',
    width: '100%',
    padding: '16px',
  },
});

const WarningIconWrapper = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  paddingTop: '20px',
  color: '#ff6b6b'
});

/* =======================
   COMPONENT
======================= */
const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  
  // Review Form States
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [warningOpen, setWarningOpen] = useState(false);

  // Edit States
  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState({ title: '', description: '', releaseDate: '', posterUrl: '' });

  // Delete States
  const [deleteReviewId, setDeleteReviewId] = useState(null);
  const [deleteReviewOpen, setDeleteReviewOpen] = useState(false);
  const [deleteMovieOpen, setDeleteMovieOpen] = useState(false);

  useEffect(() => {
    if (movie) document.title = `${movie.title} | Cineverse`;
  }, [movie]);

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const res = await api.get(`/movies/${id}`);
      setMovie(res.data);
      setReviews(res.data.reviews ? res.data.reviews.sort((a, b) => b.id - a.id) : []);
    } catch (err) {
      console.error("Error fetching movie details");
    }
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + Number(r.rating), 0) / reviews.length).toFixed(1)
    : "0.0";

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setWarningOpen(true);
      return;
    }
    try {
      await api.post('/reviews', { rating, comment, movieId: Number(id) });
      setRating(0);
      setComment('');
      fetchMovie();
    } catch (err) {
      alert("Failed to post review");
    }
  };

  // DELETE REVIEW LOGIC
  const promptDeleteReview = (reviewId) => {
    setDeleteReviewId(reviewId);
    setDeleteReviewOpen(true);
  };

  const handleConfirmDeleteReview = async () => {
    try {
      await api.delete(`/reviews/${deleteReviewId}`);
      setReviews(reviews.filter((r) => r.id !== deleteReviewId));
      setDeleteReviewOpen(false);
      fetchMovie();
    } catch (err) {
      alert("Failed to delete review");
    }
  };

  // EDIT MOVIE LOGIC
  const handleOpenEdit = () => {
    setEditData({
      title: movie.title,
      description: movie.description,
      releaseDate: movie.releaseDate,
      posterUrl: movie.posterUrl || ''
    });
    setOpenEdit(true);
  };

  const handleUpdateMovie = async () => {
    try {
      await api.patch(`/movies/${id}`, editData);
      setOpenEdit(false);
      fetchMovie(); 
    } catch {
      alert("Failed to update movie");
    }
  };

  // DELETE MOVIE LOGIC (NEW CUSTOM MODAL LOGIC)
  const handleConfirmDeleteMovie = async () => {
    try {
      await api.delete(`/movies/${id}`);
      setDeleteMovieOpen(false);
      navigate('/dashboard'); 
    } catch {
      alert("Failed to delete movie");
    }
  };

  if (!movie) return <PageWrapper><Container>Loading...</Container></PageWrapper>;

  return (
    <PageWrapper>
      <Container maxWidth="md">
        <BackButton startIcon={<ArrowLeft size={16} />} onClick={() => navigate(-1)}>Back</BackButton>

        {/* --- 1. MOVIE HEADER --- */}
        <StyledPaper sx={{ mb: 3 }}>
          <MovieHeader>
            <PosterWrapper>
              {movie.posterUrl ? (
                <DetailPoster src={movie.posterUrl} alt={movie.title} />
              ) : (
                <Film size={40} color="#555" />
              )}
            </PosterWrapper>

            <MovieInfo>
              <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, fontSize: '1.4rem' }}>
                  {movie.title}
                </Typography>
                
                {user?.role === 'admin' && (
                  <Box display="flex" gap={1} sx={{ ml: 2, flexShrink: 0 }}>
                    <IconButton size="small" onClick={handleOpenEdit} sx={{ color: '#a873ff', border: '1px solid #333' }}><Pencil size={16} /></IconButton>
                    <IconButton size="small" onClick={() => setDeleteMovieOpen(true)} sx={{ color: '#ff6b6b', border: '1px solid #333' }}><Trash2 size={16} /></IconButton>
                  </Box>
                )}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1.5 }}>
                <Typography sx={{ color: '#8a2be2', fontSize: '13px', fontWeight: 600 }}>
                  {new Date(movie.releaseDate).getFullYear()}
                </Typography>
                <Typography sx={{ color: '#444', mx: 0.5 }}>|</Typography>
                <Rating value={Number(avgRating)} readOnly precision={0.1} size="small" sx={{ '& .MuiRating-iconFilled': { color: '#8a2be2' } }} />
                <Typography sx={{ color: '#888', fontSize: '13px', ml: 0.5 }}>({reviews.length})</Typography>
              </Box>

              <Typography variant="body2" sx={{ color: '#ccc', lineHeight: 1.6 }}>
                {movie.description}
              </Typography>
            </MovieInfo>
          </MovieHeader>
        </StyledPaper>

        {/* --- 2. ADD REVIEW --- */}
        {user?.role !== 'admin' && (
          <StyledPaper sx={{ mb: 3, p: 2 }}>
            <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>Leave a Review</Typography>
            <Box component="form" onSubmit={handleSubmitReview}>
              <Box sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Rating value={rating} onChange={(e, val) => setRating(val)} size="small" sx={{ '& .MuiRating-iconFilled': { color: '#8a2be2' } }} />
              </Box>
              <StyledTextField label="Your Comment" multiline rows={2} fullWidth value={comment} onChange={(e) => setComment(e.target.value)} required />
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                 <StyledButton variant="contained" type="submit" size="small">Post</StyledButton>
              </Box>
            </Box>
          </StyledPaper>
        )}

        {/* --- 3. REVIEWS LIST --- */}
        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <MessageSquare size={16} color="#8a2be2" />
          <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>Reviews ({reviews.length})</Typography>
        </Box>

        {reviews.length === 0 ? (
          <StyledPaper sx={{ p: 2 }}><Typography sx={{ color: '#666', textAlign: 'center' }}>No reviews yet.</Typography></StyledPaper>
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review.id}>
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Avatar sx={{ bgcolor: '#2a2a2a', width: 24, height: 24 }}><User size={14} color="#a873ff" /></Avatar>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.85rem' }}>{review.user?.username}</Typography>
                      <Rating value={review.rating} readOnly size="small" />
                    </Box>
                  </Box>
                  {user?.role === 'admin' && (
                    <IconButton size="small" sx={{ color: '#444' }} onClick={() => promptDeleteReview(review.id)}><Trash2 size={14} /></IconButton>
                  )}
                </Box>
                <Typography variant="body2" sx={{ color: '#ccc', mt: 1, pl: 4 }}>{review.comment}</Typography>
              </CardContent>
            </ReviewCard>
          ))
        )}
      </Container>

      {/* --- EDIT MOVIE DIALOG --- */}
      <StyledDialog open={openEdit} onClose={() => setOpenEdit(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: '#fff' }}>Edit Movie</DialogTitle>
        <DialogContent>
          <StyledTextField label="Title" fullWidth value={editData.title} onChange={(e) => setEditData({...editData, title: e.target.value})} sx={{ mt: 2 }} />
          <StyledTextField select label="Year" fullWidth value={new Date(editData.releaseDate).getFullYear() || currentYear} onChange={(e) => setEditData({...editData, releaseDate: `${e.target.value}-01-01`})}>
            {YEARS.map(y => <MenuItem key={y} value={y}>{y}</MenuItem>)}
          </StyledTextField>
          <StyledTextField label="Poster URL" fullWidth value={editData.posterUrl} onChange={(e) => setEditData({...editData, posterUrl: e.target.value})} />
          <StyledTextField label="Description" fullWidth multiline rows={4} value={editData.description} onChange={(e) => setEditData({...editData, description: e.target.value})} />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenEdit(false)} sx={{ color: '#999' }}>Cancel</Button>
          <Button onClick={handleUpdateMovie} variant="contained" sx={{ bgcolor: '#8a2be2' }}>Update</Button>
        </DialogActions>
      </StyledDialog>

      {/* --- DELETE REVIEW DIALOG --- */}
      <StyledDialog open={deleteReviewOpen} onClose={() => setDeleteReviewOpen(false)} maxWidth="xs">
        <WarningIconWrapper><AlertCircle size={48} /></WarningIconWrapper>
        <DialogTitle sx={{ color: '#fff', textAlign: 'center' }}>Delete Review?</DialogTitle>
        <DialogContent><Typography sx={{ color: '#ccc', textAlign: 'center' }}>This action cannot be undone.</Typography></DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button onClick={() => setDeleteReviewOpen(false)} sx={{ color: '#999' }}>Cancel</Button>
          <Button onClick={handleConfirmDeleteReview} variant="contained" sx={{ bgcolor: '#ff6b6b' }}>Delete</Button>
        </DialogActions>
      </StyledDialog>

      {/* --- DELETE MOVIE DIALOG (MODAL VERSION) --- */}
      <StyledDialog open={deleteMovieOpen} onClose={() => setDeleteMovieOpen(false)} maxWidth="xs">
        <WarningIconWrapper>
          <AlertCircle size={48} />
        </WarningIconWrapper>
        <DialogTitle sx={{ color: '#fff', textAlign: 'center', fontWeight: 700 }}>
          Delete Movie?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: '#ccc', textAlign: 'center', fontSize: '0.9rem' }}>
            Are you sure you want to <strong>DELETE</strong> this movie permanently? This will remove all associated reviews and data.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button 
            onClick={() => setDeleteMovieOpen(false)} 
            sx={{ color: '#999', textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleConfirmDeleteMovie} 
            variant="contained" 
            sx={{ 
              bgcolor: '#ff6b6b', 
              '&:hover': { bgcolor: '#ff4c4c' },
              textTransform: 'none',
              borderRadius: '8px'
            }}
          >
            Delete Permanently
          </Button>
        </DialogActions>
      </StyledDialog>

      {/* --- RATING WARNING --- */}
      <StyledDialog open={warningOpen} onClose={() => setWarningOpen(false)} maxWidth="xs">
        <DialogTitle sx={{ color: '#ff6b6b' }}><AlertCircle size={20} /> Rating Required</DialogTitle>
        <DialogContent><Typography sx={{ color: '#ccc' }}>Please select a star rating.</Typography></DialogContent>
        <DialogActions><Button onClick={() => setWarningOpen(false)} sx={{ color: '#8a2be2' }}>OK</Button></DialogActions>
      </StyledDialog>

    </PageWrapper>
  );
};

export default MovieDetails;