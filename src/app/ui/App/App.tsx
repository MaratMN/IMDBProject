import { selectThemeMode } from '@/app/ui/App/Slices/app-slice';
import { Header } from '@/common/components/Header/Header';
import { Footer } from '@/common/components/Footer/Footer';
import { Routing } from '@/common/routing';
import { useAppSelector } from '@/common/hooks';
import { getTheme } from '@/common/theme/theme';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';


export const App = () => {
    const themeMode = useAppSelector(selectThemeMode);
    const theme = getTheme(themeMode);


    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                }}
            >
                <Header />
                <Box
                    component="main"
                    sx={{
                        flex: 1,
                    }}
                >
                    <Toolbar />
                    <Routing />
                </Box>
                <Footer />
            </Box>
        </ThemeProvider>
    );
};