import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import {
    Paper, Box, IconButton, Typography, CircularProgress,
} from '@mui/material';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import { getAllNotices } from '../../../redux/noticeRelated/noticeHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import TableTemplate from '../../../components/TableTemplate';
import { GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';

const ShowNotices = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { noticesList, loading, error, response } = useSelector((state) => state.notice);
    const { currentUser } = useSelector(state => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getAllNotices(currentUser._id, "Notice"));
        }
    }, [currentUser?._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const deleteHandler = (deleteID, address) => {
        dispatch(deleteUser(deleteID, address))
            .then(() => {
                dispatch(getAllNotices(currentUser._id, "Notice"));
            });
    };

    const noticeColumns = [
        { id: 'title', label: 'Notice Title', minWidth: 180 },
        { id: 'details', label: 'Details', minWidth: 250 },
        { id: 'date', label: 'Date Published', minWidth: 140 },
    ];

    const noticeRows = Array.isArray(noticesList) && noticesList.length > 0 ? noticesList.map((notice) => {
        const date = new Date(notice.date);
        const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
        return {
            title: notice.title,
            details: notice.details,
            date: dateString,
            id: notice._id,
        };
    }) : [];

    const NoticeButtonHaver = ({ row }) => {
        return (
            <IconButton onClick={() => deleteHandler(row.id, "Notice")} size="small" sx={{ color: '#ef4444' }}>
                <DeleteIcon fontSize="small" />
            </IconButton>
        );
    };

    const actions = [
        {
            icon: <NoteAddIcon color="primary" />, name: 'Add New Notice',
            action: () => navigate("/Admin/addnotice")
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Notices',
            action: () => deleteHandler(currentUser._id, "Notices")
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
                    <Box sx={{ width: 44, height: 44, borderRadius: '12px', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AnnouncementIcon sx={{ color: '#4f46e5' }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            Notice Board & Announcements
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Broadcast official news, schedule updates, and school notices to all members.
                        </Typography>
                    </Box>
                </Box>

                <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addnotice")}>
                    Post New Notice
                </GreenButton>
            </Paper>

            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
                    <CircularProgress size={32} />
                    <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>Loading Notices...</Typography>
                </Box>
            ) : response || noticeRows.length === 0 ? (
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
                    <AnnouncementIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#334155' }}>
                        No Notices Posted Yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, mb: 3 }}>
                        Post an announcement to notify students and faculty.
                    </Typography>
                    <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addnotice")}>
                        Post First Notice
                    </GreenButton>
                </Paper>
            ) : (
                <>
                    <TableTemplate buttonHaver={NoticeButtonHaver} columns={noticeColumns} rows={noticeRows} />
                    <SpeedDialTemplate actions={actions} />
                </>
            )}
        </Box>
    );
};

export default ShowNotices;