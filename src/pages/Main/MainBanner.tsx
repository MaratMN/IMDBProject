import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import type {Movie} from '@/app/Api/MovieApi.type'


type MainBannerProps = {
    movies: Movie[];

};

export const MainBanner = ({ movies }: MainBannerProps) => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [randomMovie, setRandomMovie] = useState<Movie | null>(null);

    useEffect(() => {
        if (movies.length > 0) {
            const randomIndex = Math.floor(Math.random() * movies.length);
            setRandomMovie(movies[randomIndex]);
        }
    }, [movies]);

    const SearchHandler = () => {
        if (searchQuery.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const KeyPressHandler = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            SearchHandler();
        }
    };

    if (!randomMovie) return null;

    return (
        <Box
            sx={{
                position: 'relative',
                height: '70vh',
                minHeight: 500,
                display: 'flex',
                alignItems: 'center',
                borderRadius: 2,
                overflow: 'hidden',
                mb: 4,
                backgroundImage: randomMovie.backdrop_path
                    ? `url(https://image.tmdb.org/t/p/original${randomMovie.backdrop_path})`
                    : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: 'background.paper',
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)',
                }}
            />

            <Box
                sx={{
                    position: 'relative',
                    zIndex: 1,
                    maxWidth: '600px',
                    px: { xs: 3, md: 6 },
                    color: 'white',
                }}
            >
                <Typography
                    variant="h2"
                    sx={{
                        fontWeight: 'bold',
                        mb: 1,
                        fontSize: { xs: '2rem', sm: '3rem', md: '4rem' },
                        textTransform: 'uppercase',
                        letterSpacing: '4px',
                    }}
                >
                    WELCOME
                </Typography>

                <Typography
                    variant="h6"
                    sx={{
                        mb: 4,
                        opacity: 0.9,
                        fontWeight: 300,
                        fontSize: { xs: '1rem', sm: '1.2rem' },
                    }}
                >
                    Browse highlighted titles from TMDB
                </Typography>

                {/* Поиск */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <TextField
                        fullWidth
                        placeholder="Search for a movie..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={KeyPressHandler}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                bgcolor: 'rgba(255,255,255,0.15)',
                                borderRadius: 1,
                                '& input': {
                                    color: 'white',
                                    '&::placeholder': {
                                        color: 'rgba(255,255,255,0.7)',
                                    },
                                },
                                '& fieldset': {
                                    borderColor: 'rgba(255,255,255,0.3)',
                                },
                                '&:hover fieldset': {
                                    borderColor: 'rgba(255,255,255,0.5)',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: 'white',
                                },
                            },
                        }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon sx={{ color: 'rgba(255,255,255,0.7)' }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />
                    <Button
                        variant="contained"
                        onClick={SearchHandler}
                        disabled={!searchQuery.trim()}
                        sx={{
                            px: 4,
                            textTransform: 'none',
                            flexShrink: 0,
                            fontSize: '1rem',
                            py: 1.5,
                        }}
                    >
                        Search
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};