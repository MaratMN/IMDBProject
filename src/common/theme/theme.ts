import { createTheme } from '@mui/material/styles';
import type {ThemeMode} from '@/app/ui/App/Slices/app-slice'


export const getTheme = (themeMode: ThemeMode) => {
    return createTheme({
        palette: {
            mode: themeMode,
            primary: {
                main: "#115305",
            },
        },
    });
};