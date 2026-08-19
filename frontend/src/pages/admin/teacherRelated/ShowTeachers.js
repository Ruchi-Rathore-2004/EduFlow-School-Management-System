import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllTeachers } from '../../../redux/teacherRelated/teacherHandle';
import {
    Paper, Table, TableBody, TableContainer,
    TableHead, TablePagination, Button, Box, IconButton, Typography, CircularProgress,
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import AddIcon from '@mui/icons-material/Add';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';

const ShowTeachers = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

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

    const deleteHandler = (deleteID, address) => {
        setMessage("Sorry, the delete functionality is restricted in demo mode.");
        setShowPopup(true);
    };

    const columns = [
        { id: 'name', label: 'Faculty Name', minWidth: 180 },
        { id: 'teachSubject', label: 'Assigned Subject', minWidth: 150 },
        { id: 'teachSclass', label: 'Assigned Class', minWidth: 150 },
    ];

    const rows = Array.isArray(teachersList) && teachersList.length > 0 ? teachersList.map((teacher) => {
        return {
            name: teacher.name,
            teachSubject: teacher.teachSubject?.subName || null,
            teachSclass: teacher.teachSclass?.sclassName || 'N/A',
            teachSclassID: teacher.teachSclass?._id || '',
            id: teacher._id,
        };
    }) : [];

    const actions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Teacher',
            action: () => navigate("/Admin/teachers/chooseclass")
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Teachers',
            action: () => deleteHandler(currentUser._id, "Teachers")
        },
    ];

    return (
        <Box sx={{ pb: 4 }}>
            {/* Page Header */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 44, height: 44, borderRadius: '12px', background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <SupervisorAccountIcon sx={{ color: '#059669' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            Faculty & Teachers
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Manage teaching staff, subject assignments, and class allocations.
                        </Typography>
                    </Box>
                </Box>

                <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/teachers/chooseclass")}>
                    Add New Teacher
                </GreenButton>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>Loading Faculty List...</Typography>
                </Box>
            ) : response || rows.length === 0 ? (
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        textAlign: 'center',
                        borderRadius: '16px',
                        border: '1px border-dashed #cbd5e1',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <SupervisorAccountIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#334155' }}>
                        No Teachers Registered Yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, mb: 3 }}>
                        Add your first faculty member and assign them to a class.
                    </Typography>
                    <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/teachers/chooseclass")}>
                        Add First Teacher
                    </GreenButton>
                </Paper>
            ) : (
                <Paper elevation={0} sx={{ width: '100%', overflow: 'hidden', border: '1px solid #e2e8f0', borderRadius: '16px' }}>
                    <TableContainer sx={{ maxHeight: 540 }}>
                        <Table stickyHeader aria-label="sticky table">
                            <TableHead>
                                <StyledTableRow>
                                    {columns.map((column) => (
                                        <StyledTableCell
                                            key={column.id}
                                            align={column.align}
                                            style={{ minWidth: column.minWidth, fontWeight: 700 }}
                                        >
                                            {column.label}
                                        </StyledTableCell>
                                    ))}
                                    <StyledTableCell align="center" style={{ fontWeight: 700 }}>
                                        Actions
                                    </StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            <TableBody>
                                {rows
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((row) => {
                                        return (
                                            <StyledTableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                                                {columns.map((column) => {
                                                    const value = row[column.id];
                                                    if (column.id === 'teachSubject') {
                                                        return (
                                                            <StyledTableCell key={column.id} align={column.align}>
                                                                {value ? (
                                                                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#334155' }}>{value}</Typography>
                                                                ) : (
                                                                    <Button variant="outlined" size="small"
                                                                        onClick={() => {
                                                                            navigate(`/Admin/teachers/choosesubject/${row.teachSclassID}/${row.id}`)
                                                                        }}
                                                                        sx={{ borderRadius: '8px', fontSize: '0.75rem', py: 0.3 }}
                                                                    >
                                                                        + Assign Subject
                                                                    </Button>
                                                                )}
                                                            </StyledTableCell>
                                                        );
                                                    }
                                                    return (
                                                        <StyledTableCell key={column.id} align={column.align}>
                                                            {column.format && typeof value === 'number' ? column.format(value) : value}
                                                        </StyledTableCell>
                                                    );
                                                })}
                                                <StyledTableCell align="center">
                                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                                                        <IconButton onClick={() => deleteHandler(row.id, "Teacher")} size="small" sx={{ color: '#ef4444' }}>
                                                            <PersonRemoveIcon fontSize="small" />
                                                        </IconButton>
                                                        <BlueButton variant="contained" size="small"
                                                            onClick={() => navigate("/Admin/teachers/teacher/" + row.id)}>
                                                            View Profile
                                                        </BlueButton>
                                                    </Box>
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        );
                                    })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25, 100]}
                        component="div"
                        count={rows.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={(event, newPage) => setPage(newPage)}
                        onRowsPerPageChange={(event) => {
                            setRowsPerPage(parseInt(event.target.value, 10));
                            setPage(0);
                        }}
                        sx={{ borderTop: '1px solid #e2e8f0', color: '#64748b' }}
                    />

                    <SpeedDialTemplate actions={actions} />
                </Paper>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowTeachers;