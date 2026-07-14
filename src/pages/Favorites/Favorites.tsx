import { useAppSelector } from '@/common/hooks';
import {selectFavorites} from '@/app/ui/App/Slices/favorites-slice'
import { MovieCard } from '@/common/components/MovieCard/MovieCard';
import type { Movie } from '@/app/Api/MovieApi.type';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FavoriteIcon from '@mui/icons-material/Favorite';


export const Favorites = () => {
    const favorites = useAppSelector(selectFavorites);

    if (favorites.length === 0) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '60vh',
                    textAlign: 'center',
                    px: 3,
                }}
            >
                <FavoriteIcon
                    sx={{
                        fontSize: 80,
                        color: 'rgba(255,0,0,0.18)',
                        mb: 2,
                    }}
                />
                <Typography variant="h5" color="text.secondary" sx={{ mb: 1 }}>
                    No favorite movies yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Add movies to favorites to see them on this page.
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h4" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                Favorites
            </Typography>
            <Grid container spacing={2}>
                {favorites.map((movie: Movie) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={movie.id}>
                        <MovieCard movie={movie} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};