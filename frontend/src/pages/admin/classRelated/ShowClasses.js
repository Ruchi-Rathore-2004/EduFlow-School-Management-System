import { useEffect, useState } from 'react';
import { IconButton, Box, Menu, MenuItem, ListItemIcon, Tooltip, Paper, Typography, Button, CircularProgress } from '@mui/material';
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';

import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import PostAddIcon from '@mui/icons-material/PostAdd';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import AddCardIcon from '@mui/icons-material/AddCard';
import AddIcon from '@mui/icons-material/Add';
import ClassIcon from '@mui/icons-material/Class';
import styled from 'styled-components';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';

const ShowClasses = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { sclassesList, loading, error, getresponse } = useSelector((state) => state.sclass);
  const { currentUser } = useSelector(state => state.user);

  const adminID = currentUser?._id;

  useEffect(() => {
    if (adminID) {
      dispatch(getAllSclasses(adminID, "Sclass"));
    }
  }, [adminID, dispatch]);

  if (error) {
    console.log(error);
  }

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const deleteHandler = (deleteID, address) => {
    setMessage("Sorry, the delete functionality is restricted in demo mode.");
    setShowPopup(true);
  };

  const sclassColumns = [
    { id: 'name', label: 'Class Name', minWidth: 200 },
  ];

  const sclassRows = Array.isArray(sclassesList) && sclassesList.length > 0 ? sclassesList.map((sclass) => {
    return {
      name: sclass.sclassName,
      id: sclass._id,
    };
  }) : [];

  const SclassButtonHaver = ({ row }) => {
    const actions = [
      { icon: <PostAddIcon fontSize="small" sx={{ color: '#4f46e5' }} />, name: 'Add Subjects', action: () => navigate("/Admin/addsubject/" + row.id) },
      { icon: <PersonAddAlt1Icon fontSize="small" sx={{ color: '#0284c7' }} />, name: 'Add Students', action: () => navigate("/Admin/class/addstudents/" + row.id) },
    ];
    return (
      <ButtonContainer>
        <IconButton onClick={() => deleteHandler(row.id, "Sclass")} size="small" sx={{ color: '#ef4444' }}>
          <DeleteIcon fontSize="small" />
        </IconButton>
        <BlueButton variant="contained" size="small" onClick={() => navigate("/Admin/classes/class/" + row.id)}>
          View Class
        </BlueButton>
        <ActionMenu actions={actions} />
      </ButtonContainer>
    );
  };

  const ActionMenu = ({ actions }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
    return (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title="Quick Actions">
            <Button
              onClick={handleClick}
              size="small"
              variant="outlined"
              endIcon={<SpeedDialIcon sx={{ fontSize: 16 }} />}
              sx={{ borderRadius: '8px', fontSize: '0.75rem', py: 0.4 }}
            >
              Add Options
            </Button>
          </Tooltip>
        </Box>
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          PaperProps={{
            elevation: 0,
            sx: styles.styledPaper,
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          {actions.map((action, idx) => (
            <MenuItem key={idx} onClick={action.action} sx={{ py: 1, px: 2, fontSize: '0.85rem' }}>
              <ListItemIcon fontSize="small">
                {action.icon}
              </ListItemIcon>
              {action.name}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  };

  const actions = [
    {
      icon: <AddCardIcon color="primary" />, name: 'Add New Class',
      action: () => navigate("/Admin/addclass")
    },
    {
      icon: <DeleteIcon color="error" />, name: 'Delete All Classes',
      action: () => deleteHandler(adminID, "Sclasses")
    },
  ];

  return (
    <Box sx={{ pb: 4 }}>
      {/* Page Header */}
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
            <ClassIcon sx={{ color: '#4f46e5' }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a' }}>
              Classes Management
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              View and organize academic grades and section divisions.
            </Typography>
          </Box>
        </Box>

        <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addclass")}>
          Create New Class
        </GreenButton>
      </Paper>

      {loading ? (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8, gap: 2 }}>
          <CircularProgress size={32} />
          <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 600 }}>Loading Classes...</Typography>
        </Box>
      ) : getresponse || sclassRows.length === 0 ? (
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
          <ClassIcon sx={{ fontSize: 48, color: '#94a3b8', mb: 1.5 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#334155' }}>
            No Classes Added Yet
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, mb: 3 }}>
            Start by adding your first academic class or grade section.
          </Typography>
          <GreenButton variant="contained" startIcon={<AddIcon />} onClick={() => navigate("/Admin/addclass")}>
            Add First Class
          </GreenButton>
        </Paper>
      ) : (
        <>
          <TableTemplate buttonHaver={SclassButtonHaver} columns={sclassColumns} rows={sclassRows} />
          <SpeedDialTemplate actions={actions} />
        </>
      )}
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ShowClasses;

const styles = {
  styledPaper: {
    overflow: 'visible',
    filter: 'drop-shadow(0px 4px 16px rgba(15, 23, 42, 0.12))',
    mt: 1,
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
  }
};

const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;