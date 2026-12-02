import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { Box, IconButton, Button, Tooltip } from '@mui/material';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import AnnouncementOutlinedIcon from "@mui/icons-material/AnnouncementOutlined";
import { getAllNotices } from '../../../redux/noticeRelated/noticeHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import TableTemplate from '../../../components/TableTemplate';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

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

    const NoticeButtonHaver = ({ row }) => (
        <Tooltip title="Delete notice">
            <IconButton onClick={() => deleteHandler(row.id, "Notice")} size="small" sx={{ color: 'error.main' }}>
                <DeleteOutlineIcon fontSize="small" />
            </IconButton>
        </Tooltip>
    );

    const actions = [
        {
            icon: <NoteAddIcon color="primary" />, name: 'Add New Notice',
            action: () => navigate("/Admin/addnotice")
        },
        {
            icon: <DeleteOutlineIcon color="error" />, name: 'Delete All Notices',
            action: () => deleteHandler(currentUser._id, "Notices")
        }
    ];

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                title="Notice Board & Announcements"
                subtitle="Broadcast official updates, exam schedules, and campus news to all members."
                icon={<AnnouncementOutlinedIcon />}
                actions={
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addnotice")}>
                        Post New Notice
                    </Button>
                }
            />

            {loading ? (
                <LoadingState variant="table" rows={5} />
            ) : response || noticeRows.length === 0 ? (
                <EmptyState
                    icon={<AnnouncementOutlinedIcon fontSize="large" />}
                    title="No Notices Posted Yet"
                    description="Publish your first school announcement to notify teachers and students."
                    action={
                        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addnotice")}>
                            Post First Notice
                        </Button>
                    }
                />
            ) : (
                <>
                    <TableTemplate buttonHaver={NoticeButtonHaver} columns={noticeColumns} rows={noticeRows} title="School Notices" />
                    <SpeedDialTemplate actions={actions} />
                </>
            )}
        </Box>
    );
};

export default ShowNotices;
