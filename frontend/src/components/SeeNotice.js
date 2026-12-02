import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllNotices } from '../redux/noticeRelated/noticeHandle';
import { Box } from '@mui/material';
import TableViewTemplate from './TableViewTemplate';
import { AnnouncementOutlined } from '@mui/icons-material';
import EmptyState from './ui/EmptyState';
import LoadingState from './ui/LoadingState';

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
        { id: 'details', label: 'Details', minWidth: 220 },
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
                <LoadingState variant="table" rows={3} />
            ) : response || noticeRows.length === 0 ? (
                <EmptyState
                    compact
                    icon={<AnnouncementOutlined />}
                    title="No Notices Posted Yet"
                    description="School-wide updates and official announcements will appear here once published."
                />
            ) : (
                <TableViewTemplate columns={noticeColumns} rows={noticeRows} />
            )}
        </Box>
    );
};

export default SeeNotice;
