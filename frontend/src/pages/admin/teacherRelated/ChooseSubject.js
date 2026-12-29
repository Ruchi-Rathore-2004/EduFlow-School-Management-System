import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Box, Table, TableBody, TableContainer, TableHead, Paper, Button, CircularProgress, useTheme } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { getTeacherFreeClassSubjects } from '../../../redux/sclassRelated/sclassHandle';
import { updateTeachSubject } from '../../../redux/teacherRelated/teacherHandle';
import { PurpleButton } from '../../../components/buttonStyles';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import AddIcon from '@mui/icons-material/Add';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const ChooseSubject = ({ situation }) => {
    const theme = useTheme();
    const params = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [classID, setClassID] = useState("");
    const [teacherID, setTeacherID] = useState("");
    const [loader, setLoader] = useState(false);

    const { subjectsList, loading, error, response } = useSelector((state) => state.sclass);

    useEffect(() => {
        if (situation === "Norm") {
            setClassID(params.id);
            dispatch(getTeacherFreeClassSubjects(params.id));
        } else if (situation === "Teacher") {
            const { classID: cID, teacherID: tID } = params;
            setClassID(cID);
            setTeacherID(tID);
            dispatch(getTeacherFreeClassSubjects(cID));
        }
    }, [situation, params, dispatch]);

    const updateSubjectHandler = async (teacherId, teachSubject) => {
        setLoader(true);
        const assigned = await dispatch(updateTeachSubject(teacherId, teachSubject));
        if (assigned) navigate("/Admin/teachers");
        else setLoader(false);
    };

    return (
        <Box sx={{ pb: 4 }}>
            <PageHeader
                showBack
                title="Select an Available Subject"
                subtitle="Choose an unassigned subject for this faculty member."
                icon={<MenuBookOutlinedIcon />}
            />

            {error && <Alert severity="error" sx={{ mb: 2 }}>{typeof error === 'string' ? error : 'Teacher subjects could not be loaded.'}</Alert>}

            {loading ? (
                <LoadingState variant="table" rows={4} />
            ) : response || !Array.isArray(subjectsList) || subjectsList.length === 0 ? (
                <EmptyState
                    icon={<MenuBookOutlinedIcon fontSize="large" />}
                    title="All Subjects Already Assigned"
                    description="Every subject in this class already has an assigned teacher, or no subjects have been created yet."
                    action={
                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => navigate("/Admin/addsubject/" + classID)}
                        >
                            Add New Subjects
                        </Button>
                    }
                />
            ) : (
                <Paper
                    elevation={0}
                    sx={{
                        width: '100%',
                        overflow: 'hidden',
                        borderRadius: '16px',
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: 'background.paper',
                    }}
                >
                    <TableContainer>
                        <Table aria-label="subjects table">
                            <TableHead>
                                <StyledTableRow>
                                    <StyledTableCell>#</StyledTableCell>
                                    <StyledTableCell>Subject Name</StyledTableCell>
                                    <StyledTableCell>Subject Code</StyledTableCell>
                                    <StyledTableCell align="center">Action</StyledTableCell>
                                </StyledTableRow>
                            </TableHead>
                            <TableBody>
                                {subjectsList.map((subject, index) => (
                                    <StyledTableRow hover key={subject._id}>
                                        <StyledTableCell>{index + 1}</StyledTableCell>
                                        <StyledTableCell sx={{ fontWeight: 600 }}>{subject.subName}</StyledTableCell>
                                        <StyledTableCell>{subject.subCode}</StyledTableCell>
                                        <StyledTableCell align="center">
                                            {situation === "Norm" ? (
                                                <PurpleButton
                                                    variant="contained"
                                                    size="small"
                                                    onClick={() => navigate("/Admin/teachers/addteacher/" + subject._id)}
                                                >
                                                    Select Subject
                                                </PurpleButton>
                                            ) : (
                                                <PurpleButton
                                                    variant="contained"
                                                    size="small"
                                                    disabled={loader}
                                                    onClick={() => updateSubjectHandler(teacherID, subject._id)}
                                                >
                                                    {loader ? <CircularProgress size={18} color="inherit" /> : 'Assign Subject'}
                                                </PurpleButton>
                                            )}
                                        </StyledTableCell>
                                    </StyledTableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            )}
        </Box>
    );
};

export default ChooseSubject;
