import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button } from '@mui/material';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { useNavigate } from 'react-router-dom';
import { PurpleButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const ChooseClass = ({ situation }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { sclassesList, loading, error, getresponse } = useSelector((state) => state.sclass);
    const { currentUser } = useSelector(state => state.user);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getAllSclasses(currentUser._id, "Sclass"));
        }
    }, [currentUser?._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const navigateHandler = (classID) => {
        if (situation === "Teacher") {
            navigate("/Admin/teachers/choosesubject/" + classID);
        } else if (situation === "Subject") {
            navigate("/Admin/addsubject/" + classID);
        }
    };

    const sclassColumns = [
        { id: 'name', label: 'Class Name', minWidth: 200 },
    ];

    const sclassRows = Array.isArray(sclassesList) && sclassesList.length > 0
        ? sclassesList.map((sclass) => ({
            name: sclass.sclassName,
            id: sclass._id,
        }))
        : [];

    const SclassButtonHaver = ({ row }) => (
        <PurpleButton variant="contained" size="small" onClick={() => navigateHandler(row.id)}>
            Select Class
        </PurpleButton>
    );

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                showBack
                title="Select a Class"
                subtitle={
                    situation === "Teacher"
                        ? "Choose the class where the new teacher will be assigned."
                        : "Choose the class to add new curriculum subjects."
                }
                icon={<ClassOutlinedIcon />}
            />

            {loading ? (
                <LoadingState variant="table" rows={4} />
            ) : getresponse || sclassRows.length === 0 ? (
                <EmptyState
                    icon={<ClassOutlinedIcon fontSize="large" />}
                    title="No Classes Found"
                    description="Create a class before assigning teachers or subjects."
                    action={
                        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addclass")}>
                            Add Class
                        </Button>
                    }
                />
            ) : (
                <TableTemplate buttonHaver={SclassButtonHaver} columns={sclassColumns} rows={sclassRows} title="Available Classes" />
            )}
        </Box>
    );
};

export default ChooseClass;
