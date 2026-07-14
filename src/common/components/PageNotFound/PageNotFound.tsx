import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';

export const PageNotFound = () => {
    const navigate = useNavigate();

    const goHome = () => {
        navigate('/');
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '70vh',
                textAlign: 'center',
                p: 3,
            }}
        >
            <Typography
                variant="h1"
                sx={{
                    fontSize: { xs: '120px', sm: '200px', md: '250px' },
                    fontWeight: 'bold',
                    color: 'primary.main',
                    lineHeight: 1,
                    mb: 2,
                }}
            >
                404
            </Typography>

            <Typography
                variant="h4"
                sx={{
                    textTransform: 'uppercase',
                    color: 'text.secondary',
                    mb: 3,
                    fontWeight: 500,
                }}
            >
                Page not found
            </Typography>

            <Typography
                variant="body1"
                sx={{
                    color: 'text.secondary',
                    mb: 4,
                    maxWidth: '400px',
                }}
            >
               Sorry, page not found.
            </Typography>

            <Button
                variant="contained"
                startIcon={<HomeIcon />}
                onClick={goHome}
                sx={{
                    px: 4,
                    py: 1.5,
                    textTransform: 'none',
                    fontSize: '1rem',
                }}
            >
                To main
            </Button>
        </Box>
    );
};