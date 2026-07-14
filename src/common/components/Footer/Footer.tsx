import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TelegramIcon from '@mui/icons-material/Telegram';

export const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                pt: 3,
                pb: 3,
                mt: 'auto',
                backgroundColor: 'background.paper',
                borderTop: 1,
                borderColor: 'divider',
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        © 2026 Kinopoisk Demo · Data courtesy of TMDB
                    </Typography>

                    <Stack direction="row" spacing={2}>
                        <Link
                            href="https://github.com"
                            target="_blank"
                            color="text.secondary"
                            sx={{ '&:hover': { color: 'primary.main' } }}
                        >
                            <GitHubIcon />
                        </Link>
                        <Link
                            href="https://linkedin.com"
                            target="_blank"
                            color="text.secondary"
                            sx={{ '&:hover': { color: 'primary.main' } }}
                        >
                            <LinkedInIcon />
                        </Link>
                        <Link
                            href="https://t.me"
                            target="_blank"
                            color="text.secondary"
                            sx={{ '&:hover': { color: 'primary.main' } }}
                        >
                            <TelegramIcon />
                        </Link>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
};