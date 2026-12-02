import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import PostAddIcon from '@mui/icons-material/PostAdd';
import { Box, IconButton, Button, Tooltip } from '@mui/material';
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import TableTemplate from '../../../components/TableTemplate';
import { BlueButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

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

    const deleteHandler = () => {
        setMessage("Sorry, the delete functionality is restricted in demo mode.");
        setShowPopup(true);
    };

    const subjectColumns = [
        { id: 'subName', label: 'Subject Name', minWidth: 180 },
        { id: 'sessions', label: 'Sessions', minWidth: 120 },
        { id: 'sclassName', label: 'Class / Grade', minWidth: 150 },
    ];

    const subjectRows = Array.isArray(subjectsList) && subjectsList.length > 0 ? subjectsList.map((subject) => ({
        subName: subject.subName,
        sessions: subject.sessions,
        sclassName: subject.sclassName?.sclassName || 'N/A',
        sclassID: subject.sclassName?._id || '',
        id: subject._id,
    })) : [];

    const SubjectsButtonHaver = ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
            <BlueButton
                variant="contained"
                size="small"
                onClick={() => navigate(`/Admin/subjects/subject/${row.sclassID}/${row.id}`)}
            >
                View Details
            </BlueButton>
            <Tooltip title="Delete subject">
                <IconButton onClick={deleteHandler} size="small" sx={{ color: 'error.main' }}>
                    <DeleteOutlineIcon fontSize="small" />
                </IconButton>
            </Tooltip>
        </Box>
    );

    const actions = [
        {
            icon: <PostAddIcon color="primary" />, name: 'Add New Subject',
            action: () => navigate("/Admin/subjects/chooseclass")
        },
        {
            icon: <DeleteOutlineIcon color="error" />, name: 'Delete All Subjects',
            action: deleteHandler
        }
    ];

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                title="Subjects Management"
                subtitle="Manage academic courses, session targets, and class curriculum assignments."
                icon={<MenuBookOutlinedIcon />}
                accentColor="#3b82f6"
                actions={
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/subjects/chooseclass")}>
                        Add New Subject
                    </Button>
                }
            />

            {loading ? (
                <LoadingState variant="table" rows={5} />
            ) : response || subjectRows.length === 0 ? (
                <EmptyState
                    icon={<MenuBookOutlinedIcon fontSize="large" />}
                    title="No Subjects Added Yet"
                    description="Choose a class to configure and assign new academic subjects."
                    action={
                        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/subjects/chooseclass")}>
                            Add First Subject
                        </Button>
                    }
                />
            ) : (
                <>
                    <TableTemplate buttonHaver={SubjectsButtonHaver} columns={subjectColumns} rows={subjectRows} title="Subjects Directory" />
                    <SpeedDialTemplate actions={actions} />
                </>
            )}
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowSubjects;
