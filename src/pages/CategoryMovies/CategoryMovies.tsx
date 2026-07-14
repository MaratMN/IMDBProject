import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetMoviesByCategoryQuery } from '@/app/Api/MoviesApi';
import { MovieCard } from '@/common/components/MovieCard/MovieCard';
import type {Movie} from '@/app/Api'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import {LinearProgress} from '@mui/material'


type CategoryType = 'popular' | 'top_rated' | 'upcoming' | 'now_playing';

const categories: { id: CategoryType; label: string }[] = [
    { id: 'popular', label: 'Popular' },
    { id: 'top_rated', label: 'Top Rated' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'now_playing', label: 'Now Playing' },
];

export const CategoryMovies = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [page, setPage] = useState(1);

    const category = (searchParams.get('category') as CategoryType) || 'popular';

    const { data, isLoading, error } = useGetMoviesByCategoryQuery({
        category,
        page,
    });

    const CategoryChangeHandler = (cat: CategoryType) => {
        setSearchParams({ category: cat });
        setPage(1);
    };

    if (isLoading) {
        return (
            <Box sx={{ width: '100%', mt: 4 }}>
                <LinearProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Container>
                <Alert severity="error" sx={{ mt: 2 }}>
                   Movies loading error
                </Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Category Movies
            </Typography>


            <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                {categories.map((cat) => (
                    <Button
                        key={cat.id}
                        variant={category === cat.id ? 'contained' : 'outlined'}
                        onClick={() => CategoryChangeHandler(cat.id)}
                    >
                        {cat.label}
                    </Button>
                ))}
            </Box>


            <Typography variant="h5" sx={{ mb: 2 }}>
                {categories.find((c) => c.id === category)?.label || 'Popular'} Movies
            </Typography>

            <Grid container spacing={2} columns={{ xs: 2, sm: 3, md: 4, lg: 6 }}>
                {data?.results?.map((movie: Movie) => (
                    <Grid size={1} key={movie.id}>
                        <MovieCard movie={movie} />
                    </Grid>
                ))}
            </Grid>


            {data?.total_pages !== undefined && data?.total_pages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 4 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                    >
                        ← Previous
                    </Button>
                    <Typography sx={{ display: 'flex', alignItems: 'center' }}>
                        Page {page} of {data?.total_pages}
                    </Typography>
                    <Button
                        variant="outlined"
                        onClick={() => setPage((p) => p + 1)}
                        disabled={page === data?.total_pages}
                    >
                        Next →
                    </Button>
                </Box>
            )}
        </Container>
    );
};