import { NavLink } from 'react-router-dom'
import {Path} from '@/common/routing/path'
import tmdbLogo from '@/assets/tmdb-logo.svg'
import {useAppDispatch, useAppSelector, } from '@/common/hooks';
import {changeThemeModeAC, selectThemeMode } from '@/app/ui/App/Slices/app-slice';
import {AppBar, Box, Button, Container, IconButton, Toolbar} from '@mui/material';
import Brightness3Icon from '@mui/icons-material/Brightness3';
import WbSunnyTwoToneIcon from '@mui/icons-material/WbSunnyTwoTone';



const navItems = [
    { to: Path.Main, label: 'Main' },
    { to: Path.CategoryMovies, label: 'Category Movies' },
    { to: Path.FilteredMovies, label: 'Filtered Movies' },
    { to: Path.Search, label: 'Search' },
    { to: Path.Favorites, label: 'Favorites' },
]

export const Header = () =>  {
    const themeMode = useAppSelector(selectThemeMode);
    const dispatch = useAppDispatch();

    const changeMode = () => {
        dispatch(changeThemeModeAC({
            themeMode: themeMode === 'light' ? 'dark' : 'light'
        }));
    };

    return (
        <AppBar position="fixed">
            <Toolbar>
                <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    <NavLink to={Path.Main}>
                        <Box
                            component="img"
                            src={tmdbLogo}
                            alt="TMDB"
                            sx={{
                                height: '50px',
                                width: '100px',
                                display: 'block',
                            }}
                        />
                    </NavLink>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        {navItems.map((item) => (
                            <Button
                                key={item.to}
                                component={NavLink}
                                to={item.to}
                                color="inherit"
                                sx={{
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    '&.active': {
                                        fontWeight: 'bold',
                                        borderBottom: '2px solid white',
                                    },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}

                        <IconButton onClick={changeMode} color="inherit">
                            {themeMode === 'light' ? <Brightness3Icon /> : <WbSunnyTwoToneIcon />}
                        </IconButton>
                    </Box>
                </Container>
            </Toolbar>
        </AppBar>
    );
};