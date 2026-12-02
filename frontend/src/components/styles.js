import {
    TableCell,
    TableRow,
    styled,
    tableCellClasses,
    Drawer as MuiDrawer,
    AppBar as MuiAppBar,
    alpha,
} from "@mui/material";

const drawerWidth = 264;

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.mode === 'dark' ? '#0f172a' : '#f8fafc',
        color: theme.palette.mode === 'dark' ? '#94a3b8' : '#475569',
        fontWeight: 600,
        fontSize: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        borderBottom: `1px solid ${theme.palette.divider}`,
        paddingTop: 14,
        paddingBottom: 14,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: '0.875rem',
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(148, 163, 184, 0.1)' : '#f1f5f9'}`,
        paddingTop: 14,
        paddingBottom: 14,
    },
}));

export const StyledTableRow = styled(TableRow)(({ theme }) => ({
    transition: 'background-color 0.15s ease',
    '&:hover': {
        backgroundColor: theme.palette.mode === 'dark'
            ? alpha('#6366f1', 0.06)
            : alpha('#4f46e5', 0.03),
    },
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));

export const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: theme.palette.mode === 'dark'
        ? alpha('#0b1120', 0.85)
        : alpha('#ffffff', 0.88),
    backdropFilter: 'blur(10px)',
    color: theme.palette.text.primary,
    boxShadow: 'none',
    borderBottom: `1px solid ${theme.palette.divider}`,
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    [theme.breakpoints.up('md')]: {
        ...(open && {
            marginLeft: drawerWidth,
            width: `calc(100% - ${drawerWidth}px)`,
            transition: theme.transitions.create(['width', 'margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
            }),
        }),
    },
}));

export const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        '& .MuiDrawer-paper': {
            position: 'relative',
            whiteSpace: 'nowrap',
            width: drawerWidth,
            backgroundColor: '#0b1120',
            color: '#f8fafc',
            borderRight: '1px solid rgba(148, 163, 184, 0.12)',
            transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
            }),
            boxSizing: 'border-box',
            ...(!open && {
                overflowX: 'hidden',
                transition: theme.transitions.create('width', {
                    easing: theme.transitions.easing.sharp,
                    duration: theme.transitions.duration.leavingScreen,
                }),
                width: theme.spacing(8.5),
            }),
        },
    }),
);
