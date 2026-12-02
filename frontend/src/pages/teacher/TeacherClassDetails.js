import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getClassStudents } from "../../redux/sclassRelated/sclassHandle";
import {
    Paper, Box, ButtonGroup, Button, Popper, Grow, ClickAwayListener, MenuList, MenuItem, useTheme
} from '@mui/material';
import { BlackButton, BlueButton } from "../../components/buttonStyles";
import TableTemplate from "../../components/TableTemplate";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import ClassOutlinedIcon from "@mui/icons-material/ClassOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import PageHeader from "../../components/ui/PageHeader";
import EmptyState from "../../components/ui/EmptyState";
import LoadingState from "../../components/ui/LoadingState";

const TeacherClassDetails = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { sclassStudents, loading, error, getresponse } = useSelector((state) => state.sclass);

    const { currentUser } = useSelector((state) => state.user);
    const classID = currentUser?.teachSclass?._id;
    const subjectID = currentUser?.teachSubject?._id;

    useEffect(() => {
        if (classID) {
            dispatch(getClassStudents(classID));
        }
    }, [dispatch, classID]);

    if (error) {
        console.log(error);
    }

    const studentColumns = [
        { id: 'name', label: 'Student Name', minWidth: 180 },
        { id: 'rollNum', label: 'Roll Number', minWidth: 130 },
    ];

    const studentRows = Array.isArray(sclassStudents)
        ? sclassStudents.map((student) => ({
            name: student.name,
            rollNum: student.rollNum,
            id: student._id,
        }))
        : [];

    const StudentsButtonHaver = ({ row }) => {
        const options = ['Take Attendance', 'Provide Marks'];

        const [open, setOpen] = useState(false);
        const anchorRef = React.useRef(null);
        const [selectedIndex, setSelectedIndex] = useState(0);

        const handleClick = () => {
            if (selectedIndex === 0) {
                navigate(`/Teacher/class/student/attendance/${row.id}/${subjectID}`);
            } else if (selectedIndex === 1) {
                navigate(`/Teacher/class/student/marks/${row.id}/${subjectID}`);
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
                    onClick={() => navigate("/Teacher/class/student/" + row.id)}
                >
                    View Student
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
            </Box>
        );
    };

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                title={`Class Roster — ${currentUser?.teachSclass?.sclassName || 'Assigned Class'}`}
                subtitle={`Subject: ${currentUser?.teachSubject?.subName || 'N/A'} • Manage attendance and exam marks for enrolled students.`}
                icon={<ClassOutlinedIcon />}
            />

            {loading ? (
                <LoadingState variant="table" rows={5} />
            ) : getresponse || studentRows.length === 0 ? (
                <EmptyState
                    icon={<PeopleOutlinedIcon fontSize="large" />}
                    title="No Students Found in Class"
                    description="Students enrolled in your assigned class will appear here."
                />
            ) : (
                <TableTemplate
                    buttonHaver={StudentsButtonHaver}
                    columns={studentColumns}
                    rows={studentRows}
                    title={`Class ${currentUser?.teachSclass?.sclassName || ''} Roster`}
                />
            )}
        </Box>
    );
};

export default TeacherClassDetails;
