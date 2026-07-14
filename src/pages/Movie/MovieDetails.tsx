import { useParams, useNavigate } from 'react-router-dom';
import {
    useGetMovieDetailsQuery,
    useGetMovieCreditsQuery,
    useGetSimilarMoviesQuery,
} from '@/app/Api/MovieApi';
import type {Actor, Movie} from '@/app/Api/MovieApi.type';

import { MovieCard } from '@/common/components/MovieCard/MovieCard';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import StarIcon from '@mui/icons-material/Star';

export const MovieDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const movieId = Number(id);

    const { data: movie, isLoading: movieLoading, error: movieError } = useGetMovieDetailsQuery(movieId);
    const { data: credits, isLoading: creditsLoading } = useGetMovieCreditsQuery(movieId);
    const { data: similar, isLoading: similarLoading } = useGetSimilarMoviesQuery(movieId);

    if (movieLoading || creditsLoading || similarLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (movieError || !movie) {
        return (
            <Container>
                <Alert severity="error" sx={{ mt: 2 }}>
                   Movie loading error
                </Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 2 ,  pt: 10}}>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                sx={{ mb: 3, textTransform: 'none' }}
            >
                Back
            </Button>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Box
                        component="img"
                        src={
                            movie.poster_path
                                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                : 'https://placehold.co/500x750/333333/ffffff?text=No+Poster'
                        }
                        alt={movie.title}
                        sx={{
                            width: '100%',
                            borderRadius: 2,
                            boxShadow: 3,
                        }}
                    />
                </Grid>

                <Grid size={{ xs: 12, md: 8 }}>
                    <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                        {movie.title}
                    </Typography>

                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                        {movie.tagline}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 3, mb: 2, flexWrap: 'wrap' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <StarIcon sx={{ color: 'warning.main' }} />
                            <Typography>
                                {movie.vote_average?.toFixed(1)} / 10
                            </Typography>
                        </Box>
                        <Typography color="text.secondary">
                            {movie.release_date?.slice(0, 4) || 'Year is unknown'}
                        </Typography>
                        <Typography color="text.secondary">
                            {movie.runtime} min.
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        {movie.genres?.map((genre) => (
                            <Chip key={genre.id} label={genre.name} size="small" />
                        ))}
                    </Box>

                    <Typography variant="h6" sx={{ mb: 1 }}>
                        Description
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        {movie.overview || 'Description is not available'}
                    </Typography>
                </Grid>
            </Grid>


            {credits?.cast?.length !==undefined && credits?.cast?.length > 0 && (
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h5" sx={{ mb: 2 }}>
                        Actors
                    </Typography>
                    <Grid container spacing={2}>
                        {credits.cast.slice(0, 6).map((actor: Actor) => (
                            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={actor.id}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <Box
                                        component="img"
                                        src={
                                            actor.profile_path
                                                ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                                                : 'https://placehold.co/200x300/333333/ffffff?text=No+Photo'
                                        }
                                        alt={actor.name}
                                        sx={{
                                            width: '100%',
                                            borderRadius: 2,
                                            mb: 1,
                                        }}
                                    />
                                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                                        {actor.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {actor.character}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}


            {similar?.results?.length !==undefined && similar?.results?.length > 0 && (
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h5" sx={{ mb: 2 }}>
                        Similar movies
                    </Typography>
                    <Grid container spacing={2}>
                        {similar.results.slice(0, 6).map((movie: Movie) => (
                            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={movie.id}>
                                <MovieCard movie={movie} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}
        </Container>
    );
};