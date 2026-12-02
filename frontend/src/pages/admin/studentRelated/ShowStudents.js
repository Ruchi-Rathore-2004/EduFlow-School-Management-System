import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';
import {
    Paper, Box, IconButton, Button, ButtonGroup, ClickAwayListener, Grow, Popper, MenuItem, MenuList, Tooltip, useTheme
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import AddIcon from '@mui/icons-material/Add';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';
import { BlackButton, BlueButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const ShowStudents = () => {
    const theme = useTheme();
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

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const deleteHandler = () => {
        setMessage("Sorry, the delete functionality is restricted in demo mode.");
        setShowPopup(true);
    };

    const studentColumns = [
        { id: 'name', label: 'Student Name', minWidth: 180 },
        { id: 'rollNum', label: 'Roll Number', minWidth: 120 },
        { id: 'sclassName', label: 'Class / Grade', minWidth: 150 },
    ];

    const studentRows = Array.isArray(studentsList) && studentsList.length > 0 ? studentsList.map((student) => ({
        name: student.name,
        rollNum: student.rollNum,
        sclassName: student.sclassName?.sclassName || 'N/A',
        id: student._id,
    })) : [];

    const StudentButtonHaver = ({ row }) => {
        const options = ['Take Attendance', 'Provide Marks'];

        const [open, setOpen] = useState(false);
        const anchorRef = React.useRef(null);
        const [selectedIndex, setSelectedIndex] = useState(0);

        const handleClick = () => {
            if (selectedIndex === 0) {
                navigate("/Admin/students/student/attendance/" + row.id);
            } else if (selectedIndex === 1) {
                navigate("/Admin/students/student/marks/" + row.id);
            }
        };

        const handleMenuItemClick = (event, index) => {
            setSelectedIndex(index);
            setOpen(false);
        };

        const handleClose = (event) => {
            if (anchorRef.current && anchorRef.current.contains(event.target)) return;
            setOpen(false);
        };

        return (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
                <BlueButton
                    variant="contained"
                    size="small"
                    onClick={() => navigate("/Admin/students/student/" + row.id)}
                >
                    View Profile
                </BlueButton>

                <ButtonGroup variant="contained" ref={anchorRef} size="small" sx={{ boxShadow: 'none' }}>
                    <Button onClick={handleClick} sx={{ fontSize: '0.75rem', py: 0.5, px: 1.25 }}>
                        {options[selectedIndex]}
                    </Button>
                    <BlackButton size="small" onClick={() => setOpen((prev) => !prev)} sx={{ px: 0.5, minWidth: 28 }}>
                        {open ? <KeyboardArrowUp fontSize="small" /> : <KeyboardArrowDown fontSize="small" />}
                    </BlackButton>
                </ButtonGroup>

                <Popper sx={{ zIndex: 10 }} open={open} anchorEl={anchorRef.current} transition disablePortal>
                    {({ TransitionProps, placement }) => (
                        <Grow
                            {...TransitionProps}
                            style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                        >
                            <Paper
                                elevation={0}
                                sx={{
                                    mt: 0.5,
                                    borderRadius: '10px',
                                    border: `1px solid ${theme.palette.divider}`,
                                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
                                }}
                            >
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList autoFocusItem>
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

                <Tooltip title="Remove student">
                    <IconButton onClick={deleteHandler} size="small" sx={{ color: 'error.main' }}>
                        <PersonRemoveIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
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
            action: deleteHandler
        },
    ];

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                title="Student Roster"
                subtitle="Enrolled student directory, attendance tracking, and exam mark entries."
                icon={<PeopleOutlinedIcon />}
                actions={
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addstudents")}>
                        Add New Student
                    </Button>
                }
            />

            {loading ? (
                <LoadingState variant="table" rows={5} />
            ) : response || studentRows.length === 0 ? (
                <EmptyState
                    icon={<PeopleOutlinedIcon fontSize="large" />}
                    title="No Students Enrolled Yet"
                    description="Add students to your classes to begin tracking attendance and exam performance."
                    action={
                        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addstudents")}>
                            Add First Student
                        </Button>
                    }
                />
            ) : (
                <>
                    <TableTemplate buttonHaver={StudentButtonHaver} columns={studentColumns} rows={studentRows} title="Student Directory" />
                    <SpeedDialTemplate actions={actions} />
                </>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowStudents;
