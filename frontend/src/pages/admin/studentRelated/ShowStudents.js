import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';
import {
    Paper, Box, IconButton, Typography, CircularProgress
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PeopleIcon from '@mui/icons-material/People';
import AddIcon from '@mui/icons-material/Add';
import { BlackButton, BlueButton, GreenButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';

import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import { KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Popup from '../../../components/Popup';

const ShowStudents = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { studentsList, loading, error, response } = useSelector((state) => state.student);
    const { currentUser } = useSelector(state => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getAllStudents(currentUser._id));
        }
    }, [currentUser?._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const [showPopup, setShowPopup] = React.useState(false);
    const [message, setMessage] = React.useState("");

    const deleteHandler = (deleteID, address) => {
        setMessage("Sorry, the delete functionality is restricted in demo mode.");
        setShowPopup(true);
    };

    const studentColumns = [
        { id: 'name', label: 'Student Name', minWidth: 180 },
        { id: 'rollNum', label: 'Roll Number', minWidth: 120 },
        { id: 'sclassName', label: 'Class / Grade', minWidth: 150 },
    ];

    const studentRows = Array.isArray(studentsList) && studentsList.length > 0 ? studentsList.map((student) => {
        return {
            name: student.name,
            rollNum: student.rollNum,
            sclassName: student.sclassName?.sclassName || 'N/A',
            id: student._id,
        };
    }) : [];

    const StudentButtonHaver = ({ row }) => {
        const options = ['Take Attendance', 'Provide Marks'];

        const [open, setOpen] = React.useState(false);
        const anchorRef = React.useRef(null);
        const [selectedIndex, setSelectedIndex] = React.useState(0);

        const handleClick = () => {
            if (selectedIndex === 0) {
                handleAttendance();
            } else if (selectedIndex === 1) {
                handleMarks();
            }
        };

        const handleAttendance = () => {
            navigate("/Admin/students/student/attendance/" + row.id);
        };
        const handleMarks = () => {
            navigate("/Admin/students/student/marks/" + row.id);
        };

        const handleMenuItemClick = (event, index) => {
            setSelectedIndex(index);
            setOpen(false);
        };

        const handleToggle = () => {
            setOpen((prevOpen) => !prevOpen);
        };

        const handleClose = (event) => {
            if (anchorRef.current && anchorRef.current.contains(event.target)) {
                return;
            }
            setOpen(false);
        };

        return (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <IconButton onClick={() => deleteHandler(row.id, "Student")} size="small" sx={{ color: '#ef4444' }}>
                    <PersonRemoveIcon fontSize="small" />
                </IconButton>

                <BlueButton variant="contained" size="small"
                    onClick={() => navigate("/Admin/students/student/" + row.id)}>
                    View Profile
                </BlueButton>

                <React.Fragment>
                    <ButtonGroup variant="contained" ref={anchorRef} size="small">
                        <Button onClick={handleClick} sx={{ fontSize: '0.75rem', textTransform: 'none', py: 0.4 }}>
                            {options[selectedIndex]}
                        </Button>
                        <BlackButton
                            size="small"
                            onClick={handleToggle}
                            sx={{ px: 0.5 }}
                        >
                            {open ? <KeyboardArrowUp fontSize="small" /> : <KeyboardArrowDown fontSize="small" />}
                        </BlackButton>
                    </ButtonGroup>
                    <Popper
                        sx={{ zIndex: 1 }}
                        open={open}
                        anchorEl={anchorRef.current}
                        role={undefined}
                        transition
                        disablePortal
                    >
                        {({ TransitionProps, placement }) => (
                            <Grow
                                {...TransitionProps}
                                style={{
                                    transformOrigin:
                                        placement === 'bottom' ? 'center top' : 'center bottom',
                                }}
                            >
                                <Paper elevation={4} sx={{ borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                                    <ClickAwayListener onClickAway={handleClose}>
                                        <MenuList id="split-button-menu" autoFocusItem>
                                            {options.map((option, index) => (
                                                <MenuItem
                                                    key={option}
                                                    selected={index === selectedIndex}
                                                    onClick={(event) => handleMenuItemClick(event, index)}
                                                    sx={{ fontSize: '0.825rem', py: 0.8 }}
                                                >
                                                    {option}
                                                </MenuItem>
                                            ))}
                                        </MenuList>
                                    </ClickAwayListener>
                                </Paper>
                            </Grow>
                        )}
                    </Popper>
                </React.Fragment>
            </Box>
        );
    };

    const actions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Student',
            action: () => navigate("/Admin/addstudents")
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Students',
            action: () => deleteHandler(currentUser._id, "Students")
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
                    <Box sx={{ width: 44, height: 44, borderRadius: '12px', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <PeopleIcon sx={{ color: '#4f46e5' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            Student Roster
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Enrolled student directory, attendance management, and exam mark entries.
                        </Typography>
                    </Box>
                </Box>

                <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addstudents")}>
                    Add New Student
                </GreenButton>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>Loading Student Roster...</Typography>
                </Box>
            ) : response || studentRows.length === 0 ? (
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
                    <PeopleIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#334155' }}>
                        No Students Enrolled Yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, mb: 3 }}>
                        Add students to your classes to begin tracking attendance and performance.
                    </Typography>
                    <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addstudents")}>
                        Add First Student
                    </GreenButton>
                </Paper>
            ) : (
                <>
                    <TableTemplate buttonHaver={StudentButtonHaver} columns={studentColumns} rows={studentRows} />
                    <SpeedDialTemplate actions={actions} />
                </>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowStudents;