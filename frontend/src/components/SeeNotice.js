import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllNotices } from '../redux/noticeRelated/noticeHandle';
import { Paper, Typography, Box, CircularProgress } from '@mui/material';
import TableViewTemplate from './TableViewTemplate';
import { AnnouncementOutlined } from '@mui/icons-material';

const SeeNotice = () => {
    const dispatch = useDispatch();

    const { currentUser, currentRole } = useSelector(state => state.user);
    const { noticesList, loading, error, response } = useSelector((state) => state.notice);

    useEffect(() => {
        if (currentUser) {
            if (currentRole === "Admin") {
                dispatch(getAllNotices(currentUser._id, "Notice"));
            } else if (currentUser.school) {
                const schoolID = typeof currentUser.school === 'object' ? currentUser.school._id : currentUser.school;
                dispatch(getAllNotices(schoolID, "Notice"));
            }
        }
    }, [dispatch, currentUser, currentRole]);

    if (error) {
        console.log(error);
    }

    const noticeColumns = [
        { id: 'title', label: 'Title', minWidth: 170 },
        { id: 'details', label: 'Details', minWidth: 200 },
        { id: 'date', label: 'Date', minWidth: 120 },
    ];

    const noticeRows = Array.isArray(noticesList) ? noticesList.map((notice) => {
        const date = new Date(notice.date);
        const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
        return {
            title: notice.title,
            details: notice.details,
            date: dateString,
            id: notice._id,
        };
    }) : [];

    return (
        <Box sx={{ mt: 1 }}>
            {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 6, gap: 2 }}>
                    <CircularProgress size={28} />
                    <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>Loading Notices...</Typography>
                </Box>
            ) : response || noticeRows.length === 0 ? (
                <Paper
                    elevation={0}
                    sx={{
                        p: 4,
                        textAlign: 'center',
                        borderRadius: '16px',
                        border: '1px border-dashed #cbd5e1',
                        backgroundColor: '#f8fafc',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <AnnouncementOutlined sx={{ fontSize: 40, color: '#94a3b8', mb: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#334155' }}>
                        No Notices Posted Yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5 }}>
                        Check back later for school-wide updates and announcements.
                    </Typography>
                </Paper>
            ) : (
                <TableViewTemplate columns={noticeColumns} rows={noticeRows} />
            )}
        </Box>
    );
};

export default SeeNotice;