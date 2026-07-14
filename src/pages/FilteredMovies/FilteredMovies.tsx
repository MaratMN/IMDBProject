import { useState } from 'react';
import { useDiscoverMoviesQuery, useGetGenresQuery } from '@/app/Api/MoviesApi';
import { MovieCard } from '@/common/components/MovieCard/MovieCard';
import type {Genre, Movie} from '@/app/Api/MovieApi.type';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Paper from '@mui/material/Paper';
import {LinearProgress} from '@mui/material'

type SortOption = {
    value: string;
    label: string;
};

const sortOptions: SortOption[] = [
    { value: 'popularity.desc', label: 'Popularity ↓' },
    { value: 'popularity.asc', label: 'Popularity ↑' },
    { value: 'vote_average.desc', label: 'Rating ↓' },
    { value: 'vote_average.asc', label: 'Rating ↑' },
    { value: 'primary_release_date.desc', label: 'Release date ↓' },
    { value: 'primary_release_date.asc', label: 'Release date ↑' },
    { value: 'original_title.asc', label: 'Title (A-Z)' },
    { value: 'original_title.desc', label: 'Title (Z-A)' },
];

export const FilteredMovies = () => {
    const [page, setPage] = useState(1);
    const [sortBy, setSortBy] = useState('popularity.desc');
    const [rating, setRating] = useState<number[]>([0, 10]);
    const [selectedGenres, setSelectedGenres] = useState<number[]>([]);

    const { data: genresData } = useGetGenresQuery();

    const params = {
        sort_by: sortBy,
        page,
        'vote_average.gte': rating[0],
        'vote_average.lte': rating[1],
        with_genres: selectedGenres.length > 0 ? selectedGenres.join(',') : undefined,
    };

    const { data, isLoading, error } = useDiscoverMoviesQuery(params);

    const genreToggleHandler = (genreId: number) => {
        setSelectedGenres(prev =>
            prev.includes(genreId)
                ? prev.filter(id => id !== genreId)
                : [...prev, genreId]
        );
        setPage(1);
    };

    const resetHandler = () => {
        setSortBy('popularity.desc');
        setRating([0, 10]);
        setSelectedGenres([]);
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
            <Box sx={{ p: 2 }}>
                <Alert severity="error">Error</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Filtered Movies
            </Typography>

            <Grid container spacing={3}>

                <Grid size={{ xs: 12, md: 3 }}>
                    <Paper sx={{ p: 2 }}>
                        <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                            <InputLabel>Sort by</InputLabel>
                            <Select
                                value={sortBy}
                                label="Sort by"
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    setPage(1);
                                }}
                            >
                                {sortOptions.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="body2" gutterBottom>
                                Rating: {rating[0]} - {rating[1]}
                            </Typography>
                            <Slider
                                value={rating}
                                onChange={(_, newValue) => setRating(newValue as number[])}
                                onChangeCommitted={() => setPage(1)}
                                min={0}
                                max={10}
                                step={0.1}
                                valueLabelDisplay="auto"
                            />
                        </Box>

                        <Box sx={{ mb: 2 }}>
                            <Typography variant="body2" gutterBottom>
                                Genres
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {genresData?.genres?.map((genre: Genre) => (
                                    <Chip
                                        key={genre.id}
                                        label={genre.name}
                                        size="small"
                                        color={selectedGenres.includes(genre.id) ? 'primary' : 'default'}
                                        onClick={() => genreToggleHandler(genre.id)}
                                        sx={{ cursor: 'pointer' }}
                                    />
                                ))}
                            </Box>
                        </Box>

                        <Button
                            variant="outlined"
                            color="error"
                            onClick={resetHandler}
                            fullWidth
                        >
                            Reset
                        </Button>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 9 }}>

                    <Grid container spacing={2}>
                        {data?.results?.map((movie: Movie) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={movie.id}>
                                <MovieCard movie={movie} />
                            </Grid>
                        ))}
                    </Grid>

                    {data?.total_pages !== undefined && data?.total_pages > 1 && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
                            <Button
                                variant="outlined"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >Previous
                            </Button>
                            <Typography sx={{ display: 'flex', alignItems: 'center' }}>
                                {page} / {data?.total_pages}
                            </Typography>
                            <Button
                                variant="outlined"
                                onClick={() => setPage(p => p + 1)}
                                disabled={page === data?.total_pages}
                            >Next
                            </Button>
                        </Box>
                    )}
                </Grid>
            </Grid>
        </Box>
    );
};