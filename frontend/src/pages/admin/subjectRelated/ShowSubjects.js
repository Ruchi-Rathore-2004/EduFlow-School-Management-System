import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import PostAddIcon from '@mui/icons-material/PostAdd';
import {
    Paper, Box, IconButton, Typography, CircularProgress, Button,
} from '@mui/material';
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import AssignmentIcon from "@mui/icons-material/Assignment";
import TableTemplate from '../../../components/TableTemplate';
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';

const ShowSubjects = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { subjectsList, loading, error, response } = useSelector((state) => state.sclass);
    const { currentUser } = useSelector(state => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getSubjectList(currentUser._id, "AllSubjects"));
        }
    }, [currentUser?._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const deleteHandler = (deleteID, address) => {
        setMessage("Sorry, the delete functionality is restricted in demo mode.");
        setShowPopup(true);
    };

    const subjectColumns = [
        { id: 'subName', label: 'Subject Name', minWidth: 180 },
        { id: 'sessions', label: 'Sessions', minWidth: 120 },
        { id: 'sclassName', label: 'Class / Grade', minWidth: 150 },
    ];

    const subjectRows = Array.isArray(subjectsList) && subjectsList.length > 0 ? subjectsList.map((subject) => {
        return {
            subName: subject.subName,
            sessions: subject.sessions,
            sclassName: subject.sclassName?.sclassName || 'N/A',
            sclassID: subject.sclassName?._id || '',
            id: subject._id,
        };
    }) : [];

    const SubjectsButtonHaver = ({ row }) => {
        return (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <IconButton onClick={() => deleteHandler(row.id, "Subject")} size="small" sx={{ color: '#ef4444' }}>
                    <DeleteIcon fontSize="small" />
                </IconButton>
                <BlueButton variant="contained" size="small"
                    onClick={() => navigate(`/Admin/subjects/subject/${row.sclassID}/${row.id}`)}>
                    View Details
                </BlueButton>
            </Box>
        );
    };

    const actions = [
        {
            icon: <PostAddIcon color="primary" />, name: 'Add New Subject',
            action: () => navigate("/Admin/subjects/chooseclass")
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Subjects',
            action: () => deleteHandler(currentUser._id, "Subjects")
        }
    ];

    return (
        <Box sx={{ pb: 4 }}>
            {/* Header Banner */}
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
                    <Box sx={{ width: 44, height: 44, borderRadius: '12px', background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.1) 0%, rgba(56, 189, 248, 0.05) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AssignmentIcon sx={{ color: '#0284c7' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            Subjects Management
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Manage academic courses, session requirements, and class assignments.
                        </Typography>
                    </Box>
                </Box>

                <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/subjects/chooseclass")}>
                    Add New Subject
                </GreenButton>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>Loading Subjects...</Typography>
                </Box>
            ) : response || subjectRows.length === 0 ? (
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
                    <AssignmentIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#334155' }}>
                        No Subjects Added Yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, mb: 3 }}>
                        Choose a class to assign and configure new academic subjects.
                    </Typography>
                    <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/subjects/chooseclass")}>
                        Add First Subject
                    </GreenButton>
                </Paper>
            ) : (
                <>
                    <TableTemplate buttonHaver={SubjectsButtonHaver} columns={subjectColumns} rows={subjectRows} />
                    <SpeedDialTemplate actions={actions} />
                </>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowSubjects;