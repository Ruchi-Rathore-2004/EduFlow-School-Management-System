import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { getCustomTheme } from '../theme';

const ThemeModeContext = createContext({
    mode: 'light',
    toggleThemeMode: () => { },
});

export const useThemeMode = () => useContext(ThemeModeContext);

export const CustomThemeProvider = ({ children }) => {
    const [mode, setMode] = useState(() => {
        return localStorage.getItem('eduflow_theme_mode') || 'light';
    });

    useEffect(() => {
        localStorage.setItem('eduflow_theme_mode', mode);
    }, [mode]);

    const toggleThemeMode = () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
    };

    const theme = useMemo(() => getCustomTheme(mode), [mode]);

    return (
        <ThemeModeContext.Provider value={{ mode, toggleThemeMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeModeContext.Provider>
    );
};
