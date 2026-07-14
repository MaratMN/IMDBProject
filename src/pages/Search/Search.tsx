import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearchMoviesQuery } from '@/app/Api/MoviesApi';
import { MovieCard } from '@/common/components/MovieCard/MovieCard';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import type {Movie} from '@/app/Api'

export const Search = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [page, setPage] = useState(1);
    const [query, setQuery] = useState('');

    useEffect(() => {
        const urlQuery = searchParams.get('query') || '';
        setQuery(urlQuery);
    }, [searchParams]);

    const { data, isLoading, error } = useSearchMoviesQuery(
        { query, page },
        { skip: !query }
    );

    const handleSearch = () => {
        if (query.trim()) {
            setSearchParams({ query: query.trim() });
            setPage(1);
        }
    };

    const handleClear = () => {
        setQuery('');
        setSearchParams({});
        setPage(1);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const isSearchDisabled = !query.trim();

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h4" sx={{ mb: 3, color: 'text.primary' }}>
               Search Movies
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                <TextField
                    fullWidth
                    type="search"
                    placeholder="Введите название фильма..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyPress}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            bgcolor: 'background.paper',
                        },
                    }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                            endAdornment: query && (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleClear} size="small">
                                        <CloseIcon />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        },
                    }}
                />
                <Button
                    variant="contained"
                    onClick={handleSearch}
                    disabled={isSearchDisabled}
                    sx={{
                        px: 4,
                        textTransform: 'none',
                        flexShrink: 0,
                    }}
                >
                    Search
                </Button>
            </Box>

            {!query ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        Enter a movie title to start searching
                    </Typography>
                </Box>
            ) : isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : error ? (
                <Alert severity="error" sx={{ mb: 2 }}>
                   Movies searching Error
                </Alert>
            ) : data?.results?.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        No matches found for "{query}"
                    </Typography>
                </Box>
            ) : (
                <>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Found {data?.total_results || 0} results for "{query}"
                    </Typography>

                    <Grid container spacing={3}>
                        {data?.results?.map((movie: Movie) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={movie.id}>
                                <MovieCard movie={movie} />
                            </Grid>
                        ))}
                    </Grid>

                    {data?.total_pages !==undefined && data?.total_pages > 1 && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 4 }}>
                            <Button
                                variant="outlined"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                            >
                                ← Previous
                            </Button>
                            <Typography sx={{ display: 'flex', alignItems: 'center' }}>
                                Page {page} of {data?.total_pages || 1}
                            </Typography>
                            <Button
                                variant="outlined"
                                onClick={() => setPage(p => p + 1)}
                                disabled={page === data?.total_pages}
                            >
                                Next →
                            </Button>
                        </Box>
                    )}
                </>
            )}
        </Box>
    );
};