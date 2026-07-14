import { FavoriteButton } from '@/common/components';
import type { Movie } from '@/app/Api';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import {useNavigate} from 'react-router-dom'

type Props = {
    movie: Movie;
};

export const MovieCard = ({ movie }: Props) => {
    const navigate = useNavigate();

    return (
        <Card
            onClick={() => navigate(`/movie/${movie.id}`)}
            sx={{
                maxWidth: 200,
                height: '100%',
                cursor: 'pointer',
                position: 'relative',
                margin: '0 auto',
                '&:hover': { transform: 'scale(1.05)' },
                transition: 'transform 0.2s',
            }}
        >
            {movie.poster_path ? (
                <CardMedia
                    component="img"
                    image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    sx={{ height: 250, objectFit: 'cover' }}
                />
            ) : (
                <Box sx={{ height: 250, bgcolor: '#333', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    No Poster
                </Box>
            )}

            <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                <FavoriteButton movie={movie} />
            </Box>

            <CardContent>
                <Typography sx={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {movie.title}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Rating value={movie.vote_average / 2} precision={0.1} readOnly size="small" />
                    <Typography variant="body2" color="text.secondary">
                        {movie.vote_average?.toFixed(1) || 'N/A'}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};