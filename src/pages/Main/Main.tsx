import { useGetMoviesByCategoryQuery } from '@/app/Api/MoviesApi';
import { MainBanner } from './MainBanner';
import { MovieCard } from '@/common/components/MovieCard/MovieCard';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import type {GetMoviesResponse} from '@/app/Api'
import type {Movie} from '@/app/Api/MovieApi.type'
import {LinearProgress} from '@mui/material'

type SectionProps = {
    title: string;
    data: GetMoviesResponse | undefined;
    isLoading: boolean;
    error: any;
    onViewMore: () => void;
};

const MovieSection = ({ title, data, isLoading, error, onViewMore }: SectionProps) => {
    if (isLoading) return <Box sx={{ width: '100%', mt: 4 }}>
        <LinearProgress />
    </Box>;
    if (error) return <Alert severity="error" sx={{ my: 2 }}>Error {title}</Alert>;
    if (!data?.results?.length) return null;

    return (
        <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4">{title}</Typography>
                <Button variant="outlined" onClick={onViewMore}>
                    View More →
                </Button>
            </Box>
            <Grid container spacing={2}>
                {data.results.slice(0, 6).map((movie: Movie) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={movie.id}>
                        <MovieCard movie={movie} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

const categories = [
    { key: 'popular', title: 'Popular Movies' },
    { key: 'top_rated', title: 'Top Rated Movies' },
    { key: 'upcoming', title: 'Upcoming Movies' },
    { key: 'now_playing', title: 'Now Playing Movies' },
] as const;

export const Main = () => {
    const navigate = useNavigate();

    const popular = useGetMoviesByCategoryQuery({ category: 'popular', page: 1 });
    const topRated = useGetMoviesByCategoryQuery({ category: 'top_rated', page: 1 });
    const upcoming = useGetMoviesByCategoryQuery({ category: 'upcoming', page: 1 });
    const nowPlaying = useGetMoviesByCategoryQuery({ category: 'now_playing', page: 1 });

    const isLoading = popular.isLoading || topRated.isLoading || upcoming.isLoading || nowPlaying.isLoading;
    const error = popular.error || topRated.error || upcoming.error || nowPlaying.error;

    if (isLoading) return <Box sx={{ width: '100%', mt: 4 }}>
        <LinearProgress />
    </Box>;
    if (error) return <Alert severity="error">Error</Alert>;

    return (
        <Box sx={{ p: 2 }}>
            {popular.data?.results && <MainBanner movies={popular.data.results} />}

            <Container maxWidth="lg">
                {categories.map((cat) => {
                    const queryMap = {
                        popular,
                        top_rated: topRated,
                        upcoming,
                        now_playing: nowPlaying,
                    };
                    const query = queryMap[cat.key as keyof typeof queryMap];

                    return (
                        <MovieSection
                            key={cat.key}
                            title={cat.title}
                            data={query.data}
                            isLoading={query.isLoading}
                            error={query.error}
                            onViewMore={() => navigate(`/category?category=${cat.key}`)}
                        />
                    );
                })}
            </Container>
        </Box>
    );
};