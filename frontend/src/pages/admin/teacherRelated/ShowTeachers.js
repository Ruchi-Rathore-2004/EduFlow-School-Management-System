import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllTeachers } from '../../../redux/teacherRelated/teacherHandle';
import {
    Paper, Table, TableBody, TableContainer, TableHead, TablePagination,
    Button, Box, IconButton, Typography, TextField, InputAdornment, Chip, Stack, Tooltip, useTheme
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import SupervisorAccountOutlinedIcon from '@mui/icons-material/SupervisorAccountOutlined';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { BlueButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';
import { exportToPDF, exportToExcel } from '../../../utils/exportUtils';

const ShowTeachers = () => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { teachersList, loading, error, response } = useSelector((state) => state.teacher);
    const { currentUser } = useSelector((state) => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getAllTeachers(currentUser._id));
        }
    }, [currentUser?._id, dispatch]);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    if (error) {
        console.log(error);
    }

    const deleteHandler = () => {
        setMessage("Sorry, the delete functionality is restricted in demo mode.");
        setShowPopup(true);
    };

    const columns = [
        { id: 'name', label: 'Faculty Name', minWidth: 180 },
        { id: 'teachSubject', label: 'Assigned Subject', minWidth: 160 },
        { id: 'teachSclass', label: 'Assigned Class', minWidth: 150 },
    ];

    const rows = Array.isArray(teachersList) && teachersList.length > 0 ? teachersList.map((teacher) => ({
        name: teacher.name,
        teachSubject: teacher.teachSubject?.subName || null,
        teachSclass: teacher.teachSclass?.sclassName || 'N/A',
        teachSclassID: teacher.teachSclass?._id || '',
        id: teacher._id,
    })) : [];

    const filteredRows = rows.filter((row) => {
        if (!searchTerm.trim()) return true;
        const q = searchTerm.toLowerCase();
        return (
            row.name?.toLowerCase().includes(q) ||
            row.teachSubject?.toLowerCase().includes(q) ||
            row.teachSclass?.toLowerCase().includes(q)
        );
    });

    const handleExportPDF = () => {
        const cleanRows = filteredRows.map(r => ({
            ...r,
            teachSubject: r.teachSubject || 'Unassigned',
        }));
        exportToPDF('Faculty_Directory', columns, cleanRows, 'EduFlow_Teachers_Report.pdf');
    };

    const handleExportExcel = () => {
        const exportData = filteredRows.map(r => ({
            'Faculty Name': r.name,
            'Assigned Subject': r.teachSubject || 'Unassigned',
            'Assigned Class': r.teachSclass,
        }));
        exportToExcel(exportData, 'EduFlow_Teachers_Report.xlsx');
    };

    const actions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Teacher',
            action: () => navigate("/Admin/teachers/chooseclass")
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Teachers',
            action: deleteHandler
        },
    ];

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                title="Faculty & Teachers"
                subtitle="Manage teaching staff, subject assignments, and class allocations."
                icon={<SupervisorAccountOutlinedIcon />}
                accentColor="#3b82f6"
                actions={
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/teachers/chooseclass")}>
                        Add New Teacher
                    </Button>
                }
            />

            {loading ? (
                <LoadingState variant="table" rows={5} />
            ) : response || rows.length === 0 ? (
                <EmptyState
                    icon={<SupervisorAccountOutlinedIcon fontSize="large" />}
                    title="No Teachers Registered Yet"
                    description="Register your first faculty member and assign them to a class and subject."
                    action={
                        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/teachers/chooseclass")}>
                            Add First Teacher
                        </Button>
                    }
                />
            ) : (
                <Paper
                    elevation={0}
                    sx={{
                        width: '100%',
                        overflow: 'hidden',
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: '16px',
                        backgroundColor: 'background.paper',
                    }}
                >
                    {/* Search & Export Toolbar */}
                    <Box
                        sx={{
                            p: 2,
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' },
                            alignItems: { xs: 'stretch', sm: 'center' },
                            justifyContent: 'space-between',
                            gap: 1.5,
                            borderBottom: `1px solid ${theme.palette.divider}`,
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                            <TextField
                                size="small"
                                placeholder="Search faculty, subject, class..."
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setPage(0);
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                                        </InputAdornment>
                                    ),
                                    endAdornment: searchTerm && (
                                        <InputAdornment position="end">
                                            <IconButton size="small" onClick={() => { setSearchTerm(''); setPage(0); }}>
                                                <CloseIcon fontSize="small" />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                                sx={{ minWidth: { xs: '100%', sm: 260 } }}
                            />
                            <Chip
                                label={`${filteredRows.length} ${filteredRows.length === 1 ? 'teacher' : 'teachers'}`}
                                size="small"
                                variant="outlined"
                                sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary' }}
                            />
                        </Box>

                        <Stack direction="row" spacing={1}>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<PictureAsPdfIcon fontSize="small" sx={{ color: '#ef4444' }} />}
                                onClick={handleExportPDF}
                                disabled={filteredRows.length === 0}
                            >
                                PDF
                            </Button>
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<DescriptionIcon fontSize="small" sx={{ color: '#10b981' }} />}
                                onClick={handleExportExcel}
                                disabled={filteredRows.length === 0}
                            >
                                Excel
                            </Button>
                        </Stack>
                    </Box>

                    <TableContainer sx={{ maxHeight: 540 }}>
                        <Table stickyHeader aria-label="Teachers table">
                            <TableHead>
                                <StyledTableRow>
                                    {columns.map((column) => (
                                        <StyledTableCell key={column.id} style={{ minWidth: column.minWidth }}>
                                            {column.label}
                                        </StyledTableCell>
                                    ))}
                                    <StyledTableCell align="center">Actions</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            <TableBody>
                                {filteredRows.length === 0 ? (
                                    <StyledTableRow>
                                        <StyledTableCell colSpan={4} align="center" sx={{ py: 5 }}>
                                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                No matching faculty records found.
                                            </Typography>
                                        </StyledTableCell>
                                    </StyledTableRow>
                                ) : (
                                    filteredRows
                                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                        .map((row) => (
                                            <StyledTableRow hover key={row.id}>
                                                <StyledTableCell>
                                                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                                        {row.name}
                                                    </Typography>
                                                </StyledTableCell>
                                                <StyledTableCell>
                                                    {row.teachSubject ? (
                                                        <Chip label={row.teachSubject} size="small" color="primary" variant="outlined" />
                                                    ) : (
                                                        <Button
                                                            variant="outlined"
                                                            size="small"
                                                            onClick={() => navigate(`/Admin/teachers/choosesubject/${row.teachSclassID}/${row.id}`)}
                                                            sx={{ fontSize: '0.75rem', py: 0.35 }}
                                                        >
                                                            + Assign Subject
                                                        </Button>
                                                    )}
                                                </StyledTableCell>
                                                <StyledTableCell>{row.teachSclass}</StyledTableCell>
                                                <StyledTableCell align="center">
                                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                                                        <BlueButton
                                                            variant="contained"
                                                            size="small"
                                                            onClick={() => navigate("/Admin/teachers/teacher/" + row.id)}
                                                        >
                                                            View Profile
                                                        </BlueButton>
                                                        <Tooltip title="Remove teacher">
                                                            <IconButton onClick={deleteHandler} size="small" sx={{ color: 'error.main' }}>
                                                                <PersonRemoveIcon fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </Box>
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25, 100]}
                        component="div"
                        count={filteredRows.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={(event, newPage) => setPage(newPage)}
                        onRowsPerPageChange={(event) => {
                            setRowsPerPage(parseInt(event.target.value, 10));
                            setPage(0);
                        }}
                        sx={{ borderTop: `1px solid ${theme.palette.divider}`, color: 'text.secondary' }}
                    />

                    <SpeedDialTemplate actions={actions} />
                </Paper>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowTeachers;
