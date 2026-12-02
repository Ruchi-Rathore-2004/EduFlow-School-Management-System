import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Checkbox, Tooltip } from '@mui/material';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import { getAllComplains } from '../../../redux/complainRelated/complainHandle';
import TableTemplate from '../../../components/TableTemplate';
import PageHeader from '../../../components/ui/PageHeader';
import EmptyState from '../../../components/ui/EmptyState';
import LoadingState from '../../../components/ui/LoadingState';

const SeeComplains = () => {
  const dispatch = useDispatch();
  const { complainsList, loading, error, response } = useSelector((state) => state.complain);
  const { currentUser } = useSelector(state => state.user);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(getAllComplains(currentUser._id, "Complain"));
    }
  }, [currentUser?._id, dispatch]);

  if (error) {
    console.log(error);
  }

  const complainColumns = [
    { id: 'user', label: 'Submitted By', minWidth: 160 },
    { id: 'complaint', label: 'Details', minWidth: 260 },
    { id: 'date', label: 'Date', minWidth: 130 },
  ];

  const complainRows = Array.isArray(complainsList) && complainsList.length > 0
    ? complainsList.map((complain) => {
      const date = new Date(complain.date);
      const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
      return {
        user: complain.user?.name || 'School Member',
        complaint: complain.complaint,
        date: dateString,
        id: complain._id,
      };
    })
    : [];

  const ComplainButtonHaver = () => (
    <Tooltip title="Mark reviewed">
      <Checkbox color="primary" inputProps={{ 'aria-label': 'Mark complaint reviewed' }} />
    </Tooltip>
  );

  return (
    <Box sx={{ pb: 4 }}>
      <PageHeader
        title="Complaints & Feedback"
        subtitle="Review feedback and reported issues submitted by students and members."
        icon={<ReportProblemOutlinedIcon />}
        accentColor="#f59e0b"
      />

      {loading ? (
        <LoadingState variant="table" rows={5} />
      ) : response || complainRows.length === 0 ? (
        <EmptyState
          icon={<ReportProblemOutlinedIcon fontSize="large" />}
          title="No Complaints Submitted"
          description="Incoming complaints and student feedback will appear here for review."
          accentColor="#f59e0b"
        />
      ) : (
        <TableTemplate buttonHaver={ComplainButtonHaver} columns={complainColumns} rows={complainRows} title="Complaints Log" />
      )}
    </Box>
  );
};

export default SeeComplains;
